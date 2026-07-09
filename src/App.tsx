import React, { useState, useEffect } from "react";
import { 
  Sparkles, Star, ChevronDown, CheckCircle, Mail, MessageSquare, 
  Search, ArrowRight, User, Terminal, BookOpen, Clock, Heart, 
  MapPin, ShieldAlert, Award, Compass, RefreshCw, X, Globe, ChevronRight
} from "lucide-react";

// Sub-components
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import AITutorWidget from "./components/AITutorWidget";
import BlogSystem from "./components/BlogSystem";
import AIToolsDirectory from "./components/AIToolsDirectory";
import ResourcesLibrary from "./components/ResourcesLibrary";
import CategoriesView from "./components/CategoriesView";
import Footer from "./components/Footer";
import AdminDashboard from "./components/AdminDashboard";

// Data structures
import { 
  ARTICLES, AI_TOOLS, RESOURCES, FAQS, STATS, TESTIMONIALS, 
  CATEGORIES, Article, AITool, Resource 
} from "./types";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("home");
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [articles, setArticles] = useState<Article[]>(ARTICLES);

  // Fetch dynamic administrator posts on mount
  const fetchCustomPosts = async () => {
    try {
      const response = await fetch("/api/posts");
      if (response.ok) {
        const customPosts = await response.json();
        // Custom posts are merged in front of seed data
        setArticles([...customPosts, ...ARTICLES]);
      }
    } catch (error) {
      console.error("Error loading dynamic admin posts:", error);
    }
  };

  useEffect(() => {
    fetchCustomPosts();
  }, []);

  // Global overlay triggers
  const [searchOpen, setSearchOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState("");

  // Accordion active FAQ index tracker
  const [activeFAQIndex, setActiveFAQIndex] = useState<number | null>(null);

  // Newsletter form states
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Contact form states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactStatus, setContactStatus] = useState<"idle" | "submitting" | "success">("idle");

  // Global Hotkey ⌘K for search trigger
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Set selected post ID and route to blog view automatically
  const handlePostSelection = (postId: string | null) => {
    setSelectedPostId(postId);
    if (postId) {
      setCurrentView("blog");
    }
  };

  // Switch view helper
  const handleViewChange = (view: string) => {
    setCurrentView(view);
    setSelectedPostId(null); // Reset reading post on manual tab changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter global search results across entire platform seeds
  const getGlobalSearchResults = () => {
    if (!globalSearchQuery.trim()) return { articles: [], tools: [], resources: [] };
    const query = globalSearchQuery.toLowerCase();
    
    return {
      articles: articles.filter(a => a.title.toLowerCase().includes(query) || a.excerpt.toLowerCase().includes(query)),
      tools: AI_TOOLS.filter(t => t.name.toLowerCase().includes(query) || t.description.toLowerCase().includes(query)),
      resources: RESOURCES.filter(r => r.title.toLowerCase().includes(query) || r.description.toLowerCase().includes(query))
    };
  };

  const globalResults = getGlobalSearchResults();
  const hasGlobalResults = 
    globalResults.articles.length > 0 || 
    globalResults.tools.length > 0 || 
    globalResults.resources.length > 0;

  // Handle contact form post (simulated)
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("submitting");
    setTimeout(() => {
      setContactStatus("success");
      setContactName("");
      setContactEmail("");
      setContactMsg("");
      setTimeout(() => setContactStatus("idle"), 5000);
    }, 1500);
  };

  // Handle newsletter post
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterSuccess(true);
    setNewsletterEmail("");
    setTimeout(() => {
      setNewsletterSuccess(false);
      setNewsletterOpen(false);
    }, 3500);
  };

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans antialiased text-slate-800">
      
      {/* 1. NAVIGATION HEADER */}
      <Navigation
        currentView={currentView}
        onViewChange={handleViewChange}
        onSearchOpen={() => setSearchOpen(true)}
        onNewsletterOpen={() => setNewsletterOpen(true)}
      />

      {/* 2. MAIN CORE VIEWS CONTENT ROUTER */}
      <main className="flex-grow">
        
        {/* VIEW: HOME LANDING PAGE */}
        {currentView === "home" && (
          <div className="animate-fadeIn">
            
            {/* HERO MODULE */}
            <Hero onViewChange={handleViewChange} />

            {/* AD PLACEMENT: UNDER-HERO MINI AD (ELEGANT MONETIZATION) */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12">
              <div className="flex flex-col sm:flex-row items-center justify-between border border-blue-100 bg-blue-50/20 px-6 py-3.5 rounded-2xl text-xs text-blue-700 font-medium">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[9px] uppercase tracking-wider bg-blue-100 px-2 py-0.5 rounded-full">Sponsor</span>
                  <p>Get up to <strong>$200 in free API credits</strong> on Vercel AI platform using promo code <strong className="font-mono bg-blue-100/50 px-1.5 py-0.5 rounded text-[11px]">THINK2026</strong></p>
                </div>
                <a href="#" className="hover:underline font-bold text-blue-600 shrink-0 mt-2 sm:mt-0">Claim Credits →</a>
              </div>
            </div>

            {/* SECTION 1: FEATURED CATEGORIES BENTO GRID */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="mb-10 text-center sm:text-left">
                <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">Featured Categories</h2>
                <p className="text-slate-500 text-sm mt-1">Unlock expertly structured guidelines curated by subject matter professionals.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="home-categories-grid">
                {CATEGORIES.slice(0, 4).map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => handleViewChange("categories")}
                    className="group cursor-pointer bg-white border border-slate-200/80 rounded-2xl p-5 hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-blue-500 font-mono tracking-wider uppercase block mb-2">{cat.count} guides</span>
                      <h3 className="font-sans font-bold text-base text-slate-800 group-hover:text-blue-600 transition-colors">{cat.name}</h3>
                      <p className="text-slate-500 text-xs sm:text-sm mt-1.5 line-clamp-2 leading-relaxed">{cat.desc}</p>
                    </div>
                    <span className="text-[11px] font-bold text-slate-400 group-hover:text-blue-600 transition-colors mt-4 block">Explore Database →</span>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 2 & 6: TRENDING ARTICLES & LATEST TUTORIALS BENTO */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-50/50 border-y border-slate-100">
              <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">Trending Articles & Tutorials</h2>
                  <p className="text-slate-500 text-sm mt-1">Our most popular logical walkthroughs detailing engineering benchmarks.</p>
                </div>
                <button
                  onClick={() => handleViewChange("blog")}
                  className="inline-flex items-center space-x-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all cursor-pointer"
                >
                  <span>View All Tutorials</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="trending-articles-grid">
                
                {/* Big Featured Card */}
                {articles[0] && (
                  <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all flex flex-col md:flex-row gap-6">
                    <img
                      src={articles[0].featuredImage}
                      alt={articles[0].title}
                      className="w-full md:w-80 aspect-[16/10] md:aspect-square object-cover rounded-2xl border border-slate-100 shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">{articles[0].category}</span>
                        <h3 
                          onClick={() => handlePostSelection(articles[0].id)}
                          className="font-sans font-bold text-xl sm:text-2xl text-slate-800 hover:text-blue-600 cursor-pointer mt-3 line-clamp-2 tracking-tight leading-snug"
                        >
                          {articles[0].title}
                        </h3>
                        <p className="text-slate-500 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">{articles[0].excerpt}</p>
                      </div>

                      <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500">
                        <div className="flex items-center space-x-2">
                          <img src={articles[0].author.avatar} alt={articles[0].author.name} className="h-6 w-6 rounded-full object-cover" />
                          <span className="font-bold text-slate-700">{articles[0].author.name}</span>
                        </div>
                        <span>{articles[0].readingTime}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Vertical Secondary Cards */}
                <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
                  {articles.slice(1, 3).map((art) => (
                    <div
                      key={art.id}
                      className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all flex space-x-4 items-center"
                    >
                      <img
                        src={art.featuredImage}
                        alt={art.title}
                        className="h-16 w-16 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest block">{art.category}</span>
                        <h4 
                          onClick={() => handlePostSelection(art.id)}
                          className="font-sans font-bold text-xs sm:text-sm text-slate-800 hover:text-blue-600 cursor-pointer line-clamp-2 tracking-tight leading-tight mt-1"
                        >
                          {art.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-medium block mt-1">{art.readingTime}</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* SECTION 3: AI TOOLS SHOWCASE */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">Featured AI Platforms</h2>
                  <p className="text-slate-500 text-sm mt-1 font-medium">Evaluate top-tier generative AI systems matching daily workflows.</p>
                </div>
                <button
                  onClick={() => handleViewChange("ai-tools")}
                  className="inline-flex items-center space-x-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all cursor-pointer"
                >
                  <span>Explore AI Directory</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="home-tools-showcase">
                {AI_TOOLS.slice(0, 3).map((tool) => (
                  <div
                    key={tool.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{tool.logo}</span>
                          <h3 className="font-sans font-bold text-sm text-slate-800">{tool.name}</h3>
                        </div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase">{tool.category}</span>
                      </div>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 mb-4">{tool.description}</p>
                    </div>
                    <button
                      onClick={() => handleViewChange("ai-tools")}
                      className="w-full py-2 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 text-xs font-semibold rounded-xl text-slate-700 border border-slate-200 transition-all cursor-pointer"
                    >
                      Read Evaluation
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 4: INTERACTIVE ROADMAP GENERATOR & STUDY ASSISTANT TEASER */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-900 text-white rounded-3xl relative overflow-hidden shadow-xl border border-slate-800">
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 p-6 sm:p-10">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full uppercase tracking-wider">AI Powered</span>
                  <h2 className="font-sans font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-white leading-tight">
                    Generate Your Personalized Week-by-Week Learning Curriculum
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                    Stuck choosing what technology tool to learn? Launch our AI Roadmap Architect. Get custom lesson outlines, sandbox exercises, and interview cheatsheets prepared dynamically.
                  </p>
                  <button
                    onClick={() => handleViewChange("ai-tutor")}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg shadow-blue-500/10 transition-all cursor-pointer"
                  >
                    <span>Launch Roadmap Builder</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Animated preview window */}
                <div className="lg:col-span-5 bg-slate-800/80 border border-slate-700 p-5 rounded-2xl w-full text-left font-mono text-xs text-slate-300">
                  <div className="flex items-center space-x-1.5 border-b border-slate-700 pb-2 mb-3 text-slate-500">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>thinkopedia-curriculum-orchestrator</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-emerald-400">⚡ Initializing custom roadmap sequence...</p>
                    <p className="text-blue-400">✔ Subject: "WebAssembly Edge Runtimes"</p>
                    <p className="text-slate-400">⌛ Assembling Week 1: Memory Sandboxes & Rust-bindgen</p>
                    <p className="text-slate-400">⌛ Assembling Week 2: Dynamic GC hooks & V8 performance</p>
                    <div className="h-1 w-full bg-slate-700 rounded-full mt-4 overflow-hidden">
                      <div className="bg-blue-500 h-full w-2/3 rounded-full animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 5: FREE RESOURCES TEASER */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">Curated Downloads</h2>
                  <p className="text-slate-500 text-sm mt-1">Get immediate, clean PDF resources. Cheat sheets, checklists, and interview kits.</p>
                </div>
                <button
                  onClick={() => handleViewChange("resources")}
                  className="inline-flex items-center space-x-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all cursor-pointer"
                >
                  <span>Explore Resources</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="home-resources-teaser">
                {RESOURCES.slice(0, 2).map((res) => (
                  <div
                    key={res.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-blue-500 uppercase">{res.type}</span>
                      <h3 className="font-sans font-bold text-base text-slate-800 mt-1">{res.title}</h3>
                      <p className="text-slate-400 text-xs sm:text-sm mt-1.5 leading-relaxed line-clamp-2">{res.description}</p>
                    </div>
                    <button
                      onClick={() => handleViewChange("resources")}
                      className="p-3 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-colors shrink-0 cursor-pointer"
                    >
                      <User className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 7, 8 & 9: PRODUCTIVITY TIPS, PROGRAMMING GUIDES & TECH NEWS */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-t border-slate-100">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left part: Tech News Carousels */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Live Intel</span>
                    <h3 className="font-sans font-bold text-xl text-slate-900 mt-2">Emerging Tech News</h3>
                  </div>

                  <div className="space-y-4" id="emerging-tech-news-list">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100/60 text-slate-700">
                      <span className="text-[9px] font-bold text-blue-600">Thinkopedia Labs • July 6, 2026</span>
                      <h4 className="font-bold text-sm mt-1 text-slate-800">Google DeepMind Announces Gemini 3.5 architecture breakthrough</h4>
                      <p className="text-xs text-slate-500 mt-1">Decentralized multi-token prediction pipelines decreases latency by 45% while doubling reasoning parameters during logic operations.</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100/60 text-slate-700">
                      <span className="text-[9px] font-bold text-blue-600">W3C Press • July 4, 2026</span>
                      <h4 className="font-bold text-sm mt-1 text-slate-800">WebAssembly 3.0 reaches official draft standard status</h4>
                      <p className="text-xs text-slate-500 mt-1">New multi-threaded garbage collection integration enables direct access to graphics shaders from secure browser sandbox blocks.</p>
                    </div>
                  </div>
                </div>

                {/* Right part: Quick Productivity Tips & Programming Guides */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Pro Hack</span>
                    <h3 className="font-sans font-bold text-xl text-slate-900 mt-2">Productivity & Programming Briefs</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="briefs-grid">
                    <div className="p-5 border border-slate-200 bg-white rounded-2xl">
                      <h4 className="font-sans font-bold text-sm text-slate-800">macOS Aerospace wm tiling</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-2">
                        Configure inner gaps to 10px and outer gaps to 10px. Bind <kbd className="bg-slate-100 px-1 rounded text-slate-600">Alt + h/j/k/l</kbd> for rapid keyboard window hopping. Ditch the mouse completely.
                      </p>
                    </div>

                    <div className="p-5 border border-slate-200 bg-white rounded-2xl">
                      <h4 className="font-sans font-bold text-sm text-slate-800">React 19 conditional use()</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-2">
                        Unlike traditional hooks, the new React 19 <code className="bg-blue-50 text-blue-600 px-1 rounded">use()</code> wrapper hook can be safely called inside conditional scopes, arrays, or loops!
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* SECTION 10: COMMUNITY STATISTICS */}
            <section className="bg-slate-900 text-white py-12 border-t border-slate-800" id="community-stats-banner">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                  {STATS.map((stat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="font-sans font-extrabold text-3xl sm:text-4xl text-blue-400">{stat.value}</div>
                      <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 11: STUDENT TESTIMONIALS */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="mb-10 text-center">
                <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">Success Stories</h2>
                <p className="text-slate-500 text-sm mt-1">Read how developers and entrepreneurs are leveraging Thinkopedia to accelerate their workflows.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="testimonials-grid">
                {TESTIMONIALS.map((test, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-sm flex flex-col justify-between"
                  >
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic mb-6">
                      "{test.text}"
                    </p>
                    <div className="flex items-center space-x-3">
                      <img src={test.avatar} alt={test.name} className="h-9 w-9 rounded-full object-cover border" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">{test.name}</h4>
                        <p className="text-[10px] text-slate-500 font-semibold">{test.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 12: HOMEPAGE NEWSLETTER CONTAINER */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 mb-8" id="newsletter-homepage-block">
              <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-10 text-center max-w-4xl mx-auto shadow-md">
                <Mail className="h-8 w-8 text-blue-500 mx-auto mb-4" />
                <h3 className="font-sans font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">Join 100,000+ Learners Building the Future</h3>
                <p className="mx-auto mt-2 max-w-lg text-slate-500 text-xs sm:text-sm">
                  Subscribe to get expert machine learning fine-tuning manuals, optimized programming layouts, and tool reviews delivered weekly.
                </p>

                <form 
                  onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing to Thinkopedia Weekly!"); }}
                  className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your professional email"
                    className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-md cursor-pointer shrink-0"
                  >
                    Subscribe Free
                  </button>
                </form>
                <p className="text-[10px] text-slate-400 mt-3">We value privacy. Unsubscribe at any time. Zero spam guaranteed.</p>
              </div>
            </section>

            {/* SECTION 13: FAQS ACCORDION */}
            <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 border-t border-slate-100" id="homepage-faqs">
              <div className="mb-10 text-center">
                <h2 className="font-sans font-bold text-2xl tracking-tight text-slate-900">Frequently Asked Questions</h2>
                <p className="text-slate-500 text-sm mt-1">Clear answers to our platform, database access, and support policies.</p>
              </div>

              <div className="space-y-3" id="faqs-accordion-list">
                {FAQS.map((faq, idx) => {
                  const isOpen = activeFAQIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all shadow-sm"
                    >
                      <button
                        onClick={() => setActiveFAQIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-4 text-left font-bold text-xs sm:text-sm text-slate-800 hover:bg-slate-50/50 transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-blue-600" : ""}`} />
                      </button>
                      
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs sm:text-sm text-slate-500 leading-relaxed border-t border-slate-100/60 pt-3 animate-fadeIn">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECTION 14: INTERACTIVE CONTACT FORM */}
            <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 border-t border-slate-100" id="homepage-contact">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="mb-6 text-center">
                  <h3 className="font-sans font-bold text-xl text-slate-900">Get in Touch</h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Have any questions, sponsorship queries, or feedback? Send us a direct message!</p>
                </div>

                {contactStatus === "success" ? (
                  <div className="text-center py-6 animate-fadeIn" id="contact-success-banner">
                    <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
                    <h4 className="font-bold text-base text-slate-800">Message Sent Successfully!</h4>
                    <p className="text-slate-500 text-xs mt-1">Thank you. The Thinkopedia team will get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-form">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Dr. Rivera"
                          className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Your Email</label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="rivera@think.edu"
                          className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Detailed Inquiry</label>
                      <textarea
                        required
                        rows={4}
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        placeholder="Specify details, sponsorship ideas, or custom roadmap questions..."
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={contactStatus === "submitting"}
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-50"
                    >
                      {contactStatus === "submitting" ? "Sending message securely..." : "Submit Inquiry"}
                    </button>
                  </form>
                )}
              </div>
            </section>

          </div>
        )}

        {/* VIEW: BLOG READS & GUIDES */}
        {currentView === "blog" && (
          <BlogSystem 
            onViewChange={handleViewChange}
            selectedPostId={selectedPostId}
            onPostSelect={handlePostSelection}
            articles={articles}
          />
        )}

        {/* VIEW: AI TOOLS SHAPE */}
        {currentView === "ai-tools" && (
          <AIToolsDirectory />
        )}

        {/* VIEW: RESOURCES LIBRARY */}
        {currentView === "resources" && (
          <ResourcesLibrary />
        )}

        {/* VIEW: CATEGORIES */}
        {currentView === "categories" && (
          <CategoriesView onPostSelect={handlePostSelection} articles={articles} />
        )}

        {/* VIEW: PRIVATE ADMIN GATEWAY */}
        {currentView === "admin" && (
          <AdminDashboard 
            articles={articles}
            onPostsUpdated={fetchCustomPosts}
            onViewChange={handleViewChange}
          />
        )}

        {/* VIEW: ABOUT PAGE */}
        {currentView === "about" && (
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 animate-fadeIn" id="about-page">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">Our Story</span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">The Vision of Thinkopedia</h2>
              <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl mx-auto">Making advanced software, AI fine-tuning parameters, and productivity hacks simple, logical, and practical for everyone.</p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <div className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">Our Mission</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  To bypass typical code school fluff. We curate hyper-focused, bento-styled walkthroughs explaining actual engineering constraints.
                </p>
              </div>

              <div className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">Our Vision</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  To train the next 1 million software builders and AI fine-tuners, equipping them with absolute logic and execution.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="border-t border-slate-200 pt-10" id="about-timeline">
              <h3 className="font-sans font-bold text-lg text-slate-800 mb-8 text-center sm:text-left">Milestones & History</h3>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200">
                
                <div className="relative pl-10">
                  <div className="absolute left-1.5 top-1 h-4 w-4 rounded-full bg-blue-600 border-4 border-white shadow-md" />
                  <span className="text-xs font-bold text-blue-600">Jan 2024 • Foundational Launch</span>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">Thinkopedia launches with a core target audience of software engineers wishing to integrate early LLM chains. Subscriptions grew past 15,000 in days.</p>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-1.5 top-1 h-4 w-4 rounded-full bg-blue-600 border-4 border-white shadow-md" />
                  <span className="text-xs font-bold text-blue-600">Dec 2025 • Interactive AI Integration</span>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">Added server-side tutoring engines, giving students instant roadmap answers, fine-tuning scripts, and automated diagnostic code review.</p>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-1.5 top-1 h-4 w-4 rounded-full bg-blue-600 border-4 border-white shadow-md" />
                  <span className="text-xs font-bold text-blue-600">July 2026 • 150K Monthly active learners</span>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">Today, Thinkopedia is a major resource hubs for tech startups, students, and indie developers globally.</p>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* VIEW: CONTACT PAGE */}
        {currentView === "contact" && (
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 animate-fadeIn" id="contact-page">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
              <div className="text-center mb-10">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">Support</span>
                <h2 className="font-sans font-bold text-3xl text-slate-900 mt-2">Get in Touch</h2>
                <p className="text-slate-500 text-sm mt-1">Submit business inquiries, sponsorship requests, or platform support queries.</p>
              </div>

              {contactStatus === "success" ? (
                <div className="text-center py-10 animate-fadeIn" id="contact-page-success">
                  <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
                  <h3 className="font-sans font-bold text-xl text-slate-800">Inquiry Received!</h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-2">Our help desk is reviewing your ticket and will follow up shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">First & Last Name</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Alex Chen"
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Developer Email</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="alex@gmail.com"
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Inquiry / Message</label>
                    <textarea
                      required
                      rows={5}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Write your details, partnership outline, or question..."
                      className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Send Secure Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* VIEW: AI TUTOR SUITE */}
        {currentView === "ai-tutor" && (
          <AITutorWidget />
        )}

      </main>

      {/* 3. PREMIUM FOOTER */}
      <Footer onViewChange={handleViewChange} />

      {/* 4. NEWSLETTER POPUP MODAL */}
      {newsletterOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" id="global-newsletter-modal">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-md p-6 sm:p-8 shadow-2xl relative text-center">
            
            <button
              onClick={() => setNewsletterOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-950 rounded-full hover:bg-slate-50 transition-all"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="h-12 w-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mx-auto mb-4">
              <Mail className="h-6 w-6" />
            </div>

            {newsletterSuccess ? (
              <div className="py-6 animate-fadeIn" id="newsletter-success-portal">
                <CheckCircle className="h-10 w-10 text-emerald-500 mx-auto mb-3" />
                <h4 className="font-bold text-lg text-slate-800">You Are Subscribed!</h4>
                <p className="text-slate-500 text-xs mt-1">Get ready for your first premium Thinkopedia update this Sunday.</p>
              </div>
            ) : (
              <div>
                <h3 className="font-sans font-bold text-lg text-slate-900 tracking-tight">Join 100K+ Tech Learners</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
                  Get the latest AI algorithms, modern coding cheat sheets, and automation setups straight to your inbox.
                </p>

                <form onSubmit={handleNewsletterSubmit} className="mt-6 space-y-3">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-2.5 text-sm border border-slate-200 bg-white rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Subscribe Free
                  </button>
                </form>
                <p className="text-[10px] text-slate-400 mt-3">We respect your privacy. Safe unsubscription links are included in every dispatch.</p>
              </div>
            )}

          </div>
        </div>
      )}

      {/* 5. GLOBAL SEARCH INTERACTIVE MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-28" id="global-search-modal">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-xl shadow-2xl overflow-hidden relative flex flex-col">
            
            {/* Search inputs bar */}
            <div className="flex items-center px-4 border-b border-slate-100">
              <Search className="h-5 w-5 text-slate-400 shrink-0" />
              <input
                id="global-modal-search-input"
                type="text"
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder="Search tutorials, prompt kits, or AI tools..."
                className="w-full px-3 py-4 text-sm text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none"
                autoFocus
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-[11px] font-bold text-slate-400 hover:text-slate-900 border border-slate-200 rounded-lg px-2 py-1 bg-slate-50 transition-all shrink-0"
              >
                ESC
              </button>
            </div>

            {/* Suggested Searches / Recent Search links */}
            {!globalSearchQuery ? (
              <div className="p-5 bg-slate-50/50" id="search-suggestion-panel">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { text: "Fine-Tuning", view: "blog", pId: "llm-fine-tuning-guide-2026" },
                    { text: "React 19", view: "blog", pId: "mastering-react-19-serverless" },
                    { text: "v0 by Vercel", view: "ai-tools", pId: null },
                    { text: "Cheatsheet", view: "resources", pId: null }
                  ].map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (s.pId) {
                          handlePostSelection(s.pId);
                        } else {
                          handleViewChange(s.view);
                        }
                        setSearchOpen(false);
                      }}
                      className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-1.5 hover:border-blue-400 hover:text-blue-600 transition-all"
                    >
                      {s.text}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Search Results display list */
              <div className="max-h-80 overflow-y-auto p-4 space-y-4" id="search-results-list">
                {!hasGlobalResults ? (
                  <p className="text-center py-6 text-xs text-slate-400 italic">No exact matches found for your keyword. Try looking up 'Fine-tuning', 'React', or 'v0'.</p>
                ) : (
                  <div>
                    {/* 1. Matches in Guides */}
                    {globalResults.articles.length > 0 && (
                      <div className="space-y-2 mb-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-blue-500">Guides & Tutorials</p>
                        {globalResults.articles.map(art => (
                          <div
                            key={art.id}
                            onClick={() => { handlePostSelection(art.id); setSearchOpen(false); }}
                            className="p-2.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 cursor-pointer transition-all flex items-center justify-between text-xs"
                          >
                            <span className="font-bold text-slate-800 line-clamp-1">{art.title}</span>
                            <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 2. Matches in AI Tools */}
                    {globalResults.tools.length > 0 && (
                      <div className="space-y-2 mb-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-violet-500">AI tools evaluations</p>
                        {globalResults.tools.map(tool => (
                          <div
                            key={tool.id}
                            onClick={() => { handleViewChange("ai-tools"); setSearchOpen(false); }}
                            className="p-2.5 rounded-xl border border-slate-100 hover:border-violet-200 hover:bg-violet-50/20 cursor-pointer transition-all flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-bold text-slate-800 mr-2">{tool.logo} {tool.name}</span>
                              <span className="text-[9px] text-slate-400 uppercase">{tool.pricing}</span>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 3. Matches in Downloads */}
                    {globalResults.resources.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Free Downloads</p>
                        {globalResults.resources.map(res => (
                          <div
                            key={res.id}
                            onClick={() => { handleViewChange("resources"); setSearchOpen(false); }}
                            className="p-2.5 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/20 cursor-pointer transition-all flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-bold text-slate-800 mr-2">{res.title}</span>
                              <span className="text-[9px] text-slate-400">{res.downloadSize}</span>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Search Footer */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
              <span>Press <kbd className="bg-white border px-1 rounded">ESC</kbd> or click outside to dismiss</span>
              <span>⌘K to prompt global search anytime</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
