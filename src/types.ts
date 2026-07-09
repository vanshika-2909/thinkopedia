// Types and Seed Data for Thinkopedia

export interface Author {
  name: string;
  avatar: string;
  role: string;
  bio: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Markdown text or extensive formatted HTML/text
  featuredImage: string;
  category: string;
  readingTime: string;
  publishedDate: string;
  updatedDate: string;
  author: Author;
  tags: string[];
  views: number;
  likes: number;
  commentsList: Comment[];
  tableOfContents: string[];
}

export interface AITool {
  id: string;
  name: string;
  logo: string;
  banner: string;
  description: string;
  pricing: "Free" | "Paid" | "Freemium";
  priceDetail: string;
  rating: number;
  category: "Writing" | "Coding" | "Design" | "Productivity" | "Video" | "Marketing";
  features: string[];
  useCases: string[];
  pros: string[];
  cons: string[];
  alternatives: string[];
  faqs: { question: string; answer: string }[];
  ctaUrl: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "Prompt Library" | "Cheat Sheet" | "Checklist" | "PDF Guide" | "Template" | "Interview Prep";
  downloadSize: string;
  downloadsCount: number;
  rating: number;
  iconName: string;
}

export interface TechNewsItem {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  url: string;
  summary: string;
}

// ==========================================
// SEED DATA
// ==========================================

export const AUTHORS: Record<string, Author> = {
  alex: {
    name: "Dr. Alex Rivera",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    role: "AI Research Lead & Author",
    bio: "Former Senior AI Scientist at OpenAI. Dedicated to making neural networks and machine learning intuitive for the next generation of engineers.",
  },
  sarah: {
    name: "Sarah Jenkins",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    role: "Senior Full-Stack Architect",
    bio: "Ex-Vercel Developer Advocate. Passionate about modern web ecosystems, developer workflows, and serverless architectures.",
  },
  marcus: {
    name: "Marcus Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    role: "Automation & Productivity Expert",
    bio: "Founding engineer of several automation startups. Specialist in LLM orchestration, agentic workflows, and keyboard-driven productivity.",
  },
};

export const CATEGORIES = [
  { id: "ai", name: "Artificial Intelligence", count: 24, desc: "Explore Deep Learning, LLMs, Neural Networks, and Generative Systems.", icon: "Brain" },
  { id: "ml", name: "Machine Learning", count: 18, desc: "Master algorithms, regression, neural classifiers, and predictive modelling.", icon: "Cpu" },
  { id: "ds", name: "Data Science", count: 14, desc: "Unlock datasets using Python, pandas, Jupyter, and visual data tools.", icon: "BarChart" },
  { id: "programming", name: "Programming", count: 32, desc: "Modern software design patterns, TypeScript, Rust, and systems architecture.", icon: "Code" },
  { id: "python", name: "Python", count: 21, desc: "From automation scripts and data wrangling to powerful machine learning frameworks.", icon: "Terminal" },
  { id: "web-dev", name: "Web Development", count: 28, desc: "Vite, React, serverless, Next.js, CSS grid layouts, and edge compute runtime.", icon: "Globe" },
  { id: "automation", name: "Automation", count: 15, desc: "Integrate LLM agents, Zapier, Webhooks, and browser-control scripts.", icon: "Zap" },
  { id: "productivity", name: "Productivity", count: 19, desc: "Notion structures, Linear configurations, keyboard shortcuts, and deep work setups.", icon: "Sparkles" },
  { id: "blogging", name: "Blogging", count: 10, desc: "SEO architecture, newsletter distribution, content funnels, and organic reach.", icon: "FileText" },
  { id: "cybersecurity", name: "Cybersecurity", count: 12, desc: "Application security, network defense protocols, and securing AI endpoints.", icon: "ShieldAlert" },
  { id: "cloud", name: "Cloud Computing", count: 16, desc: "Docker orchestration, Kubernetes clusters, Cloud Run, AWS, and serverless scales.", icon: "Cloud" },
  { id: "tech-news", name: "Tech News", count: 45, desc: "Live coverage of major breakthroughs, hardware launches, and tech policies.", icon: "Rss" },
];

export const ARTICLES: Article[] = [
  {
    id: "llm-fine-tuning-guide-2026",
    title: "The Ultimate Guide to Fine-Tuning LLMs: From Zero to Production in 2026",
    excerpt: "Learn how to selectively train weights, configure LoRA parameters, curate clean training datasets, and host custom AI models cost-effectively.",
    category: "Artificial Intelligence",
    readingTime: "12 min read",
    publishedDate: "July 2, 2026",
    updatedDate: "July 5, 2026",
    author: AUTHORS.alex,
    featuredImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80",
    tags: ["Fine Tuning", "LLM", "Python", "PyTorch", "LoRA", "HuggingFace"],
    views: 4520,
    likes: 812,
    tableOfContents: [
      "Introduction to Fine-Tuning",
      "Why LoRA (Low-Rank Adaptation) Matters",
      "Curating and Structuring Datasets",
      "Step-by-Step Training in PyTorch",
      "Evaluation and Deployment Strategies",
      "Practical Code Walkthrough"
    ],
    content: `
### 1. Introduction to Fine-Tuning

In 2026, training massive LLMs from scratch is no longer the standard approach for 99% of businesses. Instead, **Parameter-Efficient Fine-Tuning (PEFT)**, and specifically **LoRA (Low-Rank Adaptation)**, has emerged as the industry gold standard. Fine-tuning allows developers to adapt pre-trained foundational models (like Llama 3.x, Gemma, or Mistral) to domain-specific datasets, ensuring customized vocabularies, tone, and functional outputs.

### 2. Why LoRA (Low-Rank Adaptation) Matters

LoRA reduces the number of trainable parameters by up to **99.9%** by inserting low-rank decomposition matrices into the attention layers of the transformer. Instead of adjusting all weights in a 70-billion-parameter model, LoRA only updates auxiliary matrices, keeping the original base model weights completely frozen.

#### Core Benefits:
- **Drastically Reduced VRAM Requirements**: Run 7B model tuning on a single consumer GPU (24GB VRAM).
- **No Catastrophic Forgetting**: The foundational knowledge of the pre-trained model remains intact.
- **Hot-Swappable Adapters**: Run multiple specialized adapters on the same frozen base model instance.

### 3. Curating and Structuring Datasets

The success of your fine-tuned model depends entirely on dataset quality. A single noisy sample can derail model behavior. Structure your dataset in a unified conversational standard (like OpenAI's message format or HuggingFace ChatTemplate):

\`\`\`json
[
  {
    "messages": [
      {"role": "system", "content": "You are a Thinkopedia assistant explaining quantum physics simply."},
      {"role": "user", "content": "What is quantum entanglement?"},
      {"role": "assistant", "content": "Think of it as a magical pair of shoes..."}
    ]
  }
]
\`\`\`

### 4. Step-by-Step Training in PyTorch

Here is an optimized training setup using the HuggingFace \`peft\` and \`trl\` libraries:

\`\`\`python
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import LoraConfig, get_peft_model
from trl import SFTTrainer

# 1. Load frozen base model
model_id = "gemma-2b"
model = AutoModelForCausalLM.from_pretrained(
    model_id, 
    device_map="auto", 
    torch_dtype=torch.float16
)

# 2. Configure LoRA parameters
peft_config = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "v_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)

model = get_peft_model(model, peft_config)
print(f"Trainable parameters: {model.print_trainable_parameters()}")
\`\`\`

### 5. Evaluation and Deployment Strategies

Once trained, evaluate your model using benchmarks like **MMLU** or customized test prompts. When deploying to production:
1. Merge the LoRA adapter back into the base weights for maximum inference speed, OR
2. Use an inference engine like **vLLM** which supports dynamic LoRA loading, enabling you to serve 10 different customized models from a single GPU server.
    `,
    commentsList: [
      { id: "1", author: "Devon M.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80", date: "3 days ago", content: "This is hands-down the cleanest breakdown of LoRA I've read. The pyTorch code worked perfectly on my RTX 4090!" },
      { id: "2", author: "Emily Lin", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&auto=format&fit=crop&q=80", date: "Yesterday", content: "How do you handle dataset cleaning at scale? Would love a follow-up article on synthetic dataset generation." },
    ]
  },
  {
    id: "mastering-react-19-serverless",
    title: "Mastering React 19 and Serverless Actions: Architecting Next-Gen SPA",
    excerpt: "A deep dive into the official React 19 features including Server Actions, the new use() hook, form actions, and document metadata optimization.",
    category: "Web Development",
    readingTime: "9 min read",
    publishedDate: "June 28, 2026",
    updatedDate: "July 1, 2026",
    author: AUTHORS.sarah,
    featuredImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80",
    tags: ["React 19", "Web Development", "TypeScript", "Vite", "Server Actions"],
    views: 3120,
    likes: 549,
    tableOfContents: [
      "The Evolution of React 19",
      "Unveiling Server Actions",
      "The Revolutionary use() Hook",
      "Form Management Upgrades",
      "Vite Config Tips for React 19"
    ],
    content: `
### 1. The Evolution of React 19

React 19 marks a fundamental shift in how we manage UI state and fetch server-side resources. By shipping compiler-driven optimization and natively incorporating Server Actions, React is moving away from excessive \`useEffect\` declarations and manual memoization.

### 2. Unveiling Server Actions

Server Actions allow React client components to trigger server-side Node.js or edge functions directly inside native form submission triggers or event handlers.

#### Old Way:
1. Form submits.
2. Handler prevents default behavior.
3. Call \`fetch('/api/submit')\`.
4. Manage loading, error, and success state variables manually.

#### React 19 Way:
\`\`\`tsx
// Action triggered directly on the form
async function signupAction(formData: FormData) {
  'use server';
  const email = formData.get("email");
  await saveUserToDatabase(email);
}

export default function SignupForm() {
  return (
    <form action={signupAction} className="space-y-4">
      <input name="email" type="email" placeholder="Enter email" required />
      <button type="submit">Subscribe</button>
    </form>
  );
}
\`\`\`

### 3. The Revolutionary use() Hook

React 19 introduces a universal \`use()\` hook that resolves Promises and reads context directly during render. Unlike standard hooks, \`use()\` can be called conditionally or inside loops!

\`\`\`tsx
import { use } from 'react';

function WeatherDisplay({ weatherPromise }) {
  // Resolves the promise during render, suspended by <Suspense>
  const weather = use(weatherPromise);
  return <p>Current temperature: {weather.temp}°C</p>;
}
\`\`\`

This cuts down on boilerplates and makes data loading highly responsive.
    `,
    commentsList: [
      { id: "1", author: "Tyler Vance", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop&q=80", date: "1 week ago", content: "The use() hook is an absolute game changer. Finally, conditional loading is simple!" },
    ]
  },
  {
    id: "agentic-workflows-llm-agents-2026",
    title: "The Shift to Agentic Workflows: Building Multi-Agent Systems in Python",
    excerpt: "Why single prompts are failing in enterprise environments, and how to design state-driven agent chains using CrewAI and LangGraph.",
    category: "Automation",
    readingTime: "10 min read",
    publishedDate: "June 15, 2026",
    updatedDate: "June 25, 2026",
    author: AUTHORS.marcus,
    featuredImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    tags: ["AI Agents", "Python", "Automation", "LangChain", "CrewAI"],
    views: 5840,
    likes: 1205,
    tableOfContents: [
      "What are Agentic Workflows?",
      "The Core Architecture of an Agent",
      "Designing Multi-Agent Crews",
      "LangGraph State Machines",
      "Practical Agentic Python Demo"
    ],
    content: `
### 1. What are Agentic Workflows?

Prompt engineering is transitioning from single-turn inputs to autonomous **Agentic Workflows**. In an agentic workflow, instead of asking an LLM to generate an entire final report instantly, we delegate tasks to specialized agent nodes that can search the web, execute code, reflect on drafts, and refine outputs iteratively.

According to AI researcher Dr. Andrew Ng, agentic workflows can help a smaller model (like Gemma-7B) outperform a zero-shot larger model on coding benchmarks.

### 2. The Core Architecture of an Agent

An autonomous agent consists of four pillars:
1. **Role Profile**: Clear directives detailing what the agent is (e.g., "Senior Software Reviewer").
2. **Memory**: Short-term conversational state and long-term vector-backed database retrieve.
3. **Tools**: Access to calculator, terminal, web-scraper, or file systems.
4. **Planning**: Decision structures like ReAct (Reasoning and Acting) loops.

### 3. Designing Multi-Agent Crews with CrewAI

Here is how you organize a writer agent and a reviewer agent to build high-quality research reports collaboratively:

\`\`\`python
from crewai import Agent, Task, Crew, Process

# Researcher Agent
researcher = Agent(
    role='Lead Tech Analyst',
    goal='Uncover groundbreaking insights in emerging technology',
    backstory="You are a senior tech writer obsessed with details and accuracy.",
    verbose=True,
    allow_delegation=False
)

# Writer Agent
writer = Agent(
    role='Professional Technical Writer',
    goal='Write compelling articles based on analyst reports',
    backstory="You translate complex mathematical algorithms into premium readable articles.",
    verbose=True,
    allow_delegation=True
)
\`\`\`
    `,
    commentsList: []
  },
  {
    id: "keyboard-only-developer-productivity-macos",
    title: "Keyboard-Only macOS Setup: Raycast, Sketchybar, and Aerospace",
    excerpt: "Ditch your mouse completely. An exhaustive guide to configuring Aerospace tiling window manager, custom Raycast hotkeys, and shell aliases.",
    category: "Productivity",
    readingTime: "7 min read",
    publishedDate: "May 10, 2026",
    updatedDate: "May 20, 2026",
    author: AUTHORS.marcus,
    featuredImage: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=80",
    tags: ["macOS", "Raycast", "Aerospace", "Productivity", "Dotfiles"],
    views: 2900,
    likes: 423,
    tableOfContents: [
      "Why Go Mouse-Free?",
      "Aerospace: Modern i3 for macOS",
      "Raycast Commands & Quicklinks",
      "Custom Shell Aliases & Functions"
    ],
    content: `
### 1. Why Go Mouse-Free?

Taking your hands off the keyboard to reach for a mouse takes roughly 1.5 seconds. Multiply that by 500 times a day, and you lose valuable hours of deep flow state each week. A mouse-free developer experience minimizes shoulder strain and lets you navigate code and windows with high-speed precision.

### 2. Aerospace: Modern i3 for macOS

Aerospace is a new revolutionary tiling window manager for macOS that mimics the Linux i3 wm behavior. It supports multiple workspaces, custom layouts, and a clean configuration file:

\`\`\`toml
# ~/.aerospace.toml
[gaps]
inner = 10
outer = 10

[mode.main.binding]
alt-h = 'focus left'
alt-j = 'focus down'
alt-k = 'focus up'
alt-l = 'focus right'

alt-shift-h = 'move left'
alt-shift-j = 'move down'
alt-shift-k = 'move up'
alt-shift-l = 'move right'
\`\`\`
    `,
    commentsList: []
  }
];

export const AI_TOOLS: AITool[] = [
  {
    id: "v0-by-vercel",
    name: "v0 by Vercel",
    logo: "⚡",
    banner: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    description: "Generative UI system by Vercel that converts natural language prompts into beautifully styled Tailwind CSS and React component blocks.",
    pricing: "Freemium",
    priceDetail: "$20/month for premium credits. Free tier provides 20 credits per day.",
    rating: 4.9,
    category: "Coding",
    features: [
      "Conversational UI iteration",
      "Tailwind and Shadcn component generation",
      "Direct copy-paste JSX code blocks",
      "Figma asset style matching",
      "Instant responsive preview mode"
    ],
    useCases: [
      "Rapid prototyping of web application dashboards",
      "Creating highly customized landing page components",
      "Bypassing standard template designs for bespoke web forms"
    ],
    pros: [
      "Pragmatic, beautiful Tailwind CSS utility class combinations",
      "Extremely fast feedback loops",
      "Integrates with React, Next.js, and standard HTML"
    ],
    cons: [
      "Free credits deplete rapidly for complex designs",
      "Can occasionally generate legacy packages if not specifically prompted"
    ],
    alternatives: ["Claude 3.5 Sonnet", "Bolt.new", "Lovable.dev"],
    faqs: [
      { question: "Can I use v0 generated code in commercial projects?", answer: "Yes, all code generated by v0 is owned by you and completely free to use under standard MIT licenses." },
      { question: "Does it support React 19?", answer: "Yes, v0 supports React 18 and React 19 out of the box." }
    ],
    ctaUrl: "https://v0.dev"
  },
  {
    id: "claude-ai",
    name: "Claude AI (Anthropic)",
    logo: "✍️",
    banner: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
    description: "State-of-the-art conversational LLM featuring the Artifacts UI, ideal for technical writing, logical analysis, code debugging, and large-context parsing.",
    pricing: "Freemium",
    priceDetail: "$20/month for Claude Pro. Free tier offers standard access.",
    rating: 4.8,
    category: "Writing",
    features: [
      "Artifacts interactive panel",
      "200K token context window",
      "In-depth coding and algorithmic understanding",
      "System integration and API connector design"
    ],
    useCases: [
      "Refactoring complex monolithic codebase blocks",
      "Drafting high-quality technical documentation or ebooks",
      "Validating algorithms and security protocol structures"
    ],
    pros: [
      "Exceptional nuance, flow, and human tone in technical prose",
      "Massive input window easily fits entire codebases"
    ],
    cons: [
      "Does not support live Google Web Search natively without plugins",
      "Usage limits apply even on paid Pro tier during peak traffic"
    ],
    alternatives: ["ChatGPT Plus", "Gemini Advanced", "DeepSeek-V3"],
    faqs: [
      { question: "What is Claude's maximum token output?", answer: "Claude can output up to 8,192 tokens in a single request on modern models." }
    ],
    ctaUrl: "https://claude.ai"
  },
  {
    id: "midjourney-v6",
    name: "Midjourney v6",
    logo: "🎨",
    banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    description: "The world's most advanced AI image generator capable of rendering photorealistic visuals, UI mockups, and stunning brand illustrations.",
    pricing: "Paid",
    priceDetail: "Starts at $10/month. No permanent free tier is currently available.",
    rating: 4.7,
    category: "Design",
    features: [
      "Photorealistic camera model styling",
      "Inpainting and outpainting tools",
      "Consistent character reference tags (--cref)",
      "Web interface editor alongside Discord bot"
    ],
    useCases: [
      "Designing beautiful website hero illustrations and avatars",
      "Creating highly unique branding kits and logo templates",
      "Prototyping dynamic mobile application mockups"
    ],
    pros: [
      "Unparalleled artistic fidelity, textures, and realism",
      "Advanced control modifiers like style tuning"
    ],
    cons: [
      "Discord-reliant onboarding can feel clumsy for beginners",
      "Strict content filters can sometimes flags abstract words"
    ],
    alternatives: ["Stable Diffusion XL", "DALL-E 3", "Imagen 3"],
    faqs: [
      { question: "Can I generate vector graphics directly?", answer: "No, Midjourney produces raster images (PNG/JPG), but you can vectorize them with vector converters." }
    ],
    ctaUrl: "https://midjourney.com"
  }
];

export const RESOURCES: Resource[] = [
  {
    id: "gemini-prompt-cheatsheet",
    title: "Gemini 3.5 & Flash Master Prompt Library",
    description: "Our complete curated set of 120+ structured system prompts for code generation, architectural analysis, copy-editing, and synthetic data preparation.",
    type: "Prompt Library",
    downloadSize: "1.4 MB",
    downloadsCount: 12450,
    rating: 4.9,
    iconName: "Sparkles"
  },
  {
    id: "react-19-quick-sheet",
    title: "React 19 & Next.js 15 Quick Cheat Sheet",
    description: "A compact, highly printable PDF covering use(), Server Actions, form states, and the compiler flags in single-page configurations.",
    type: "Cheat Sheet",
    downloadSize: "850 KB",
    downloadsCount: 9540,
    rating: 4.8,
    iconName: "FileText"
  },
  {
    id: "python-automation-checklist",
    title: "The Python Web Scraping & Automation Checklist",
    description: "An interactive step-by-step PDF manual on setting up Playwright, bypassing cloudflare defenses, and storing clean dataset parses.",
    type: "Checklist",
    downloadSize: "2.1 MB",
    downloadsCount: 6120,
    rating: 4.7,
    iconName: "CheckSquare"
  },
  {
    id: "technical-interview-prep",
    title: "Thinkopedia Technical Interview & Code Kit",
    description: "50+ classic algorithmic challenges written in TypeScript and Python with detailed step-by-step memory/complexity analysis maps.",
    type: "Interview Prep",
    downloadSize: "4.2 MB",
    downloadsCount: 8430,
    rating: 4.9,
    iconName: "Code"
  }
];

export const FAQS = [
  {
    question: "Is Thinkopedia completely free to use?",
    answer: "Thinkopedia provides hundreds of high-quality articles, guides, and tools completely free. We also offer select downloadable premium kits, custom AI-powered roadmap tutoring, and ad-supported resources to support the platform."
  },
  {
    question: "Can I request custom topics or roadmaps?",
    answer: "Yes! By using our interactive Thinkopedia AI Tutor located on the screen, you can generate customized learning roadmaps on any emerging tech topic in real-time."
  },
  {
    question: "Do you offer official certifications?",
    answer: "Currently, Thinkopedia focuses on practical knowledge, real-world projects, and code execution. We believe a rich GitHub repository beats standard certifications, so our tutorials are designed around building tangible products."
  },
  {
    question: "How can I sponsor an article or tool listing?",
    answer: "For business, media, or sponsorship enquiries, please navigate to our Contact page or send a query directly through our contact forms."
  }
];

export const NEWS_ITEMS: TechNewsItem[] = [
  {
    id: "1",
    title: "Google DeepMind Announces Gemini 3.5 Architecture breakthroughs",
    source: "Thinkopedia Labs",
    publishedAt: "July 6, 2026",
    url: "#",
    summary: "A revolutionary multi-token prediction structure that decreases latency by 45% while doubling logical coding accuracy."
  },
  {
    id: "2",
    title: "WebAssembly 3.0 reaches official draft standard status",
    source: "W3C Press",
    publishedAt: "July 4, 2026",
    url: "#",
    summary: "Enabling multi-threaded GC access and raw GPU shaders directly inside secure, sandbox micro-runtimes."
  }
];

export const STATS = [
  { value: "150K+", label: "Monthly Active Learners" },
  { value: "450+", label: "Premium Tech Tutorials" },
  { value: "98.7%", label: "Student Success Rate" },
  { value: "100K+", label: "Newsletter Subscribers" }
];

export const TESTIMONIALS = [
  {
    name: "Christian Harris",
    role: "Junior React Developer at Stripe",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    text: "Thinkopedia's deep-dive articles are unparalleled. I learned more from their React 19 serverless walkthrough than from three full video courses."
  },
  {
    name: "Maria Kostas",
    role: "Data Scientist at Waymo",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
    text: "Their LoRA fine-tuning tutorial was incredibly pragmatic. The Python snippets worked out of the box and helped me structure our team's Gemma model adapter."
  },
  {
    name: "Brandon Lee",
    role: "Founder at SyncLab",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=100&auto=format&fit=crop&q=80",
    text: "As an entrepreneur, the AI Tools Showcase is my go-to source to find workflow optimization platforms. The pros and cons list are incredibly honest."
  }
];
