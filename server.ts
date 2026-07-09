import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import "dotenv/config";
import fs from "fs/promises";


const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ----------------- AI ENDPOINTS -----------------

// 1. CONCEPT EXPLAINER
app.post("/api/gemini/explain", async (req, res) => {
  try {
    const { concept, contextCode } = req.body;
    if (!concept) {
      res.status(400).json({ error: "Concept or query is required" });
      return;
    }

    const ai = getAIClient();
    const prompt = contextCode
      ? `Explain the following programming code or technology concept: "${concept}"\n\nCode snippet context:\n\`\`\`\n${contextCode}\n\`\`\`\n\nProvide an elegant, highly structured, and simplified breakdown. Use clean markdown formatting with beautiful visual hierarchy, bullet points, and practical analogies. Make it perfect for both beginners and developers.`
      : `Explain the technology concept: "${concept}". Provide a clear, simplified, and engaging guide with analogies, real-world applications, and why it matters in today's tech ecosystem. Format with beautiful markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite developer, AI researcher, and master tech educator at Thinkopedia. You explain complex programming, mathematics, and advanced machine learning concepts using gorgeous analogies, crisp clear language, and clean developer guidelines. Never be dry; make learning feel exciting and premium.",
      },
    });

    res.json({ result: response.text });
  } catch (error: any) {
    console.error("Explain Error:", error);
    res.status(500).json({ error: error.message || "Failed to process concept explanation." });
  }
});

// 2. AI TUTOR CHAT
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Messages array is required" });
      return;
    }

    const ai = getAIClient();
    
    // Map client-side messages to GoogleGenAI SDK format
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content || m.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "You are the premium 'Thinkopedia AI Tutor'. You are an expert across Artificial Intelligence, Web Development, Automation, and Productivity. Guide the user step-by-step. Keep responses concise, elite, formatted with elegant markdown, and encourage deep coding understanding. Write pristine code snippets with language designations where applicable.",
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Chat Error:", error);
    res.status(500).json({ error: error.message || "Failed to process chat response." });
  }
});

// 3. DYNAMIC TECH QUIZZES
app.post("/api/gemini/quiz", async (req, res) => {
  try {
    const { topic, difficulty } = req.body;
    if (!topic) {
      res.status(400).json({ error: "Topic is required" });
      return;
    }

    const ai = getAIClient();
    const prompt = `Generate an interactive tech quiz about "${topic}" at a "${difficulty || "Intermediate"}" level. Provide exactly 4 high-quality, practical multiple-choice questions with 4 distinct options, the index of the correct answer, and an elegant explanation of the answer.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "The descriptive title of the quiz" },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  question: { type: Type.STRING, description: "The conceptual or coding quiz question statement" },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Exactly four multiple-choice options"
                  },
                  correctAnswerIndex: { type: Type.INTEGER, description: "0-based index of the correct option" },
                  explanation: { type: Type.STRING, description: "Detailed explanation of why this answer is correct" }
                },
                required: ["id", "question", "options", "correctAnswerIndex", "explanation"]
              }
            }
          },
          required: ["title", "questions"]
        }
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Quiz Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate tech quiz." });
  }
});

// 4. CUSTOM LEARNING ROADMAPS
app.post("/api/gemini/roadmap", async (req, res) => {
  try {
    const { topic, experienceLevel, durationWeeks } = req.body;
    if (!topic) {
      res.status(400).json({ error: "Topic is required" });
      return;
    }

    const ai = getAIClient();
    const prompt = `Generate an elite, professional learning roadmap to master "${topic}" for a user with "${experienceLevel || "Beginner"}" experience level, structured over ${durationWeeks || 6} weeks.
    
    Structure your answer in gorgeous markdown. Include:
    - An executive summary of the target skill set.
    - A week-by-week checklist detailing exact core concepts, micro-projects, and a hands-on practical exercise.
    - Two premium custom prompt templates the user can use to practice their skills with LLMs.
    - High-quality reading/tutorial suggestions.
    
    Make it highly custom, professional, and visually structured.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the premium Thinkopedia Tech Architect. You design optimized, structured, project-driven training curriculums for professionals at top-tier startups and tech enterprises.",
      },
    });

    res.json({ roadmap: response.text });
  } catch (error: any) {
    console.error("Roadmap Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate learning roadmap." });
  }
});

// 5. ADMIN AI WRITER ASSISTANT
app.post("/api/admin/generate", async (req, res) => {
  try {
    const { mode, topic, keywords, tone } = req.body;
    if (!topic) {
      res.status(400).json({ error: "Topic/Title is required" });
      return;
    }

    const ai = getAIClient();
    let prompt = "";
    
    if (mode === "article") {
      prompt = `Write a complete, professional, highly detailed, production-ready tutorial/blog post about "${topic}" using markdown format. 
      Keywords to incorporate naturally: ${keywords || "none"}. 
      Tone of voice: ${tone || "Professional, authoritative, and educational"}.
      
      Structure should include:
      - A catchy, click-worthy H1 title.
      - A comprehensive executive summary.
      - 3-4 structured sections with descriptive H2 and H3 headings.
      - Bullet points, structured lists, and real-world code snippets (with correct markdown backticks and language labels).
      - A practical "Takeaways & Next Steps" summary.
      - Elegant SEO optimization.`;
    } else if (mode === "seo") {
      prompt = `For a tutorial about "${topic}" with keywords "${keywords || "none"}", generate:
      1. Three premium, click-worthy SEO Titles (under 60 characters).
      2. Two high-conversion Meta Descriptions (under 150 characters) designed to maximize search engine click-through rate.
      3. Five highly relevant long-tail focus keywords.
      4. A brief, optimized schema structure suggestion.
      
      Return the output formatted cleanly in markdown.`;
    } else {
      prompt = `Analyze the topic "${topic}" and keywords "${keywords || "none"}". Suggest:
      1. A complete 5-post editorial outline.
      2. Five engaging content hooks or ideas.
      3. A list of 4 logical internal linking suggestions for related tech categories.
      
      Return the output formatted cleanly in markdown.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the Thinkopedia Smart AI Writer and SEO specialist. You create masterfully optimized, engaging, and high-fidelity tech articles, guides, and metadata that rank on page one of Google and capture developer interest.",
      },
    });

    res.json({ result: response.text });
  } catch (error: any) {
    console.error("Admin AI Writer Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI content." });
  }
});

// ----------------- PRIVATE ADMIN & POSTS DIRECTORY API -----------------

const POSTS_FILE = path.join(process.cwd(), "posts.json");

async function readCustomPosts() {
  try {
    const data = await fs.readFile(POSTS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function writeCustomPosts(posts: any[]) {
  await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2), "utf-8");
}

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const ADMIN_TOKEN = "thinkopedia-admin-session-token";

function isAuthorized(req: express.Request) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return false;
  const token = authHeader.replace("Bearer ", "").trim();
  return token === ADMIN_TOKEN || token === ADMIN_PASSWORD;
}

// 1. ADMIN LOGIN / PASSWORD VERIFICATION
app.post("/api/admin/verify", (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    res.json({ success: true, token: ADMIN_TOKEN });
  } else {
    res.status(401).json({ success: false, error: "Incorrect password. Access denied." });
  }
});

// 2. GET ALL DYNAMIC CUSTOM POSTS
app.get("/api/posts", async (req, res) => {
  try {
    const posts = await readCustomPosts();
    res.json(posts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. CREATE NEW BLOG POST (ADMIN ONLY)
app.post("/api/posts", async (req, res) => {
  if (!isAuthorized(req)) {
    res.status(401).json({ error: "Unauthorized access to private admin area." });
    return;
  }
  try {
    const { title, excerpt, content, featuredImage, category, readingTime, author, tags } = req.body;
    if (!title || !content) {
      res.status(400).json({ error: "Title and content are required." });
      return;
    }

    const posts = await readCustomPosts();
    
    // Auto-extract headings from markdown to populate tableOfContents
    const tableOfContents: string[] = [];
    const headingLines = content.split("\n").filter((line: string) => line.startsWith("###") || line.startsWith("##"));
    headingLines.forEach((line: string) => {
      const text = line.replace(/^[#\s]+/, "").trim();
      if (text) tableOfContents.push(text);
    });
    if (tableOfContents.length === 0) {
      tableOfContents.push("Overview");
    }

    const newPost = {
      id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now(),
      title,
      excerpt: excerpt || (content.slice(0, 150).replace(/[#*`_]+/g, "") + "..."),
      content,
      featuredImage: featuredImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
      category: category || "Artificial Intelligence",
      readingTime: readingTime || "5 min read",
      publishedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      updatedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      author: author || {
        name: "Dr. Alex Rivera",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        role: "AI Research Lead & Author",
        bio: "Former Senior AI Scientist at OpenAI. Dedicated to making neural networks and machine learning intuitive for the next generation of engineers."
      },
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(",").map((t: string) => t.trim()).filter(Boolean) : ["AI"]),
      views: 0,
      likes: 0,
      commentsList: [],
      tableOfContents
    };

    posts.unshift(newPost); // Add new post at the top
    await writeCustomPosts(posts);
    res.status(201).json(newPost);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 4. UPDATE BLOG POST (ADMIN ONLY)
app.put("/api/posts/:id", async (req, res) => {
  if (!isAuthorized(req)) {
    res.status(401).json({ error: "Unauthorized access to private admin area." });
    return;
  }
  try {
    const { id } = req.params;
    const { title, excerpt, content, featuredImage, category, readingTime, author, tags } = req.body;
    const posts = await readCustomPosts();
    const idx = posts.findIndex((p: any) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Post not found." });
      return;
    }

    // Auto-extract headings from markdown if content is updated
    const tableOfContents: string[] = [];
    if (content) {
      const headingLines = content.split("\n").filter((line: string) => line.startsWith("###") || line.startsWith("##"));
      headingLines.forEach((line: string) => {
        const text = line.replace(/^[#\s]+/, "").trim();
        if (text) tableOfContents.push(text);
      });
    }
    if (tableOfContents.length === 0) {
      tableOfContents.push("Overview");
    }

    posts[idx] = {
      ...posts[idx],
      title: title || posts[idx].title,
      excerpt: excerpt !== undefined ? excerpt : posts[idx].excerpt,
      content: content || posts[idx].content,
      featuredImage: featuredImage || posts[idx].featuredImage,
      category: category || posts[idx].category,
      readingTime: readingTime || posts[idx].readingTime,
      author: author || posts[idx].author,
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(",").map((t: string) => t.trim()).filter(Boolean) : posts[idx].tags),
      updatedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      tableOfContents: tableOfContents.length > 0 ? tableOfContents : posts[idx].tableOfContents
    };

    await writeCustomPosts(posts);
    res.json(posts[idx]);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. DELETE BLOG POST (ADMIN ONLY)
app.delete("/api/posts/:id", async (req, res) => {
  if (!isAuthorized(req)) {
    res.status(401).json({ error: "Unauthorized access to private admin area." });
    return;
  }
  try {
    const { id } = req.params;
    const posts = await readCustomPosts();
    const filtered = posts.filter((p: any) => p.id !== id);
    if (posts.length === filtered.length) {
      res.status(404).json({ error: "Post not found." });
      return;
    }
    await writeCustomPosts(filtered);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------- VITE & STATIC FILES SERVING -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Thinkopedia Server running on http://localhost:${PORT}`);
  });
}

startServer();
