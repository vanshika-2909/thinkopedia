import React, { useState, useEffect } from "react";
import { 
  Lock, Unlock, FileText, Plus, Trash2, Edit3, Eye, RefreshCw, 
  CheckCircle, AlertCircle, Calendar, Clock, ArrowLeft, User, Image, Sparkles,
  LayoutDashboard, BookOpen, Folder, Tag, Cpu, FileArchive, Terminal, Mail,
  MessageSquare, Users, UserCheck, Search, BarChart3, TrendingUp, DollarSign,
  Megaphone, Settings, HelpCircle, LogOut, ArrowUpRight, ArrowDownRight, Key,
  Shield, HardDrive, Code, Compass, Clipboard
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Article, AUTHORS, CATEGORIES } from "../types";

interface AdminDashboardProps {
  articles: Article[];
  onPostsUpdated: () => void;
  onViewChange: (view: string) => void;
}

type AdminTab = 
  | "dashboard" 
  | "posts" 
  | "aitools" 
  | "resources" 
  | "seo" 
  | "newsletter" 
  | "users" 
  | "ads-affiliate" 
  | "ai-assistant" 
  | "settings";

export default function AdminDashboard({
  articles,
  onPostsUpdated,
  onViewChange,
}: AdminDashboardProps) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  // Layout State
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Dark mode simulation
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Search & Global filter
  const [adminSearchQuery, setAdminSearchQuery] = useState("");

  // Post form states (for Create/Edit)
  const [isComposing, setIsComposing] = useState(false);
  const [postId, setPostId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [category, setCategory] = useState("Artificial Intelligence");
  const [readingTime, setReadingTime] = useState("6 min read");
  const [selectedAuthorKey, setSelectedAuthorKey] = useState<string>("alex");
  const [tagsInput, setTagsInput] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // Deletion modals & confirmations
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // AI Content Generator state
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiKeywords, setAiKeywords] = useState("");
  const [aiTone, setAiTone] = useState("Professional and Authoritative");
  const [aiMode, setAiMode] = useState<"article" | "seo" | "outline">("article");
  const [aiResult, setAiResult] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedResult, setCopiedResult] = useState(false);

  // SEO Checker State
  const [seoTargetKeyword, setSeoTargetKeyword] = useState("Artificial Intelligence");
  const [seoTitleScore, setSeoTitleScore] = useState(0);
  const [seoContentScore, setSeoContentScore] = useState(0);

  // Dynamic state for simulation values
  const [totalSubscribers, setTotalSubscribers] = useState(14820);
  const [earnings, setEarnings] = useState(2450.75);
  const [adRevenue, setAdRevenue] = useState(1150.20);
  const [subscribers, setSubscribers] = useState<string[]>([
    "sarah.jones@techcorp.com",
    "mark.davies@innovate.dev",
    "elena.rostova@machinelearn.io",
    "dev_josh@github-builders.net",
    "clara.lim@singapore-ventures.com"
  ]);
  const [newSubEmail, setNewSubEmail] = useState("");

  // Storage Stats State
  const [storageUsed, setStorageUsed] = useState(14.8); // GB out of 50GB

  // Verify auth token on mount
  useEffect(() => {
    const token = localStorage.getItem("thinkopedia_admin_token");
    if (token === "thinkopedia-admin-session-token") {
      setIsAuthenticated(true);
    }
  }, []);

  // Simple SEO analysis on title/content change
  useEffect(() => {
    if (!title) {
      setSeoTitleScore(0);
    } else {
      let score = 50;
      if (title.length >= 40 && title.length <= 60) score += 30;
      if (title.toLowerCase().includes(seoTargetKeyword.toLowerCase())) score += 20;
      setSeoTitleScore(score);
    }

    if (!content) {
      setSeoContentScore(0);
    } else {
      let score = 40;
      if (content.length > 1000) score += 30;
      if (content.toLowerCase().includes(seoTargetKeyword.toLowerCase())) score += 30;
      setSeoContentScore(score);
    }
  }, [title, content, seoTargetKeyword]);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsVerifying(true);

    try {
      const response = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        localStorage.setItem("thinkopedia_admin_token", data.token);
        setIsAuthenticated(true);
      } else {
        setLoginError(data.error || "Incorrect admin credentials.");
      }
    } catch (err) {
      setLoginError("Failed to connect to authentication server.");
    } finally {
      setIsVerifying(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("thinkopedia_admin_token");
    setIsAuthenticated(false);
    setPassword("");
  };

  // Handle edit post setup
  const startEditPost = (post: Article) => {
    setPostId(post.id);
    setTitle(post.title);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setFeaturedImage(post.featuredImage);
    setCategory(post.category);
    setReadingTime(post.readingTime);
    setTagsInput(post.tags.join(", "));
    
    // Find matching author key
    const authorKey = Object.keys(AUTHORS).find(
      (key) => AUTHORS[key].name === post.author.name
    ) || "alex";
    setSelectedAuthorKey(authorKey);

    setIsComposing(true);
    setPreviewMode(false);
    setFormStatus("idle");
  };

  // Reset form
  const resetForm = () => {
    setPostId(null);
    setTitle("");
    setExcerpt("");
    setContent("");
    setFeaturedImage("");
    setCategory("Artificial Intelligence");
    setReadingTime("6 min read");
    setSelectedAuthorKey("alex");
    setTagsInput("");
    setPreviewMode(false);
    setFormStatus("idle");
    setIsComposing(false);
  };

  // Handle Create or Update Post Submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setFormStatus("error");
      setStatusMessage("Title and content are required.");
      return;
    }

    setFormStatus("submitting");
    const token = localStorage.getItem("thinkopedia_admin_token") || "";

    const author = AUTHORS[selectedAuthorKey] || AUTHORS.alex;
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const postPayload = {
      title,
      excerpt,
      content,
      featuredImage,
      category,
      readingTime,
      author,
      tags,
    };

    const url = postId ? `/api/posts/${postId}` : "/api/posts";
    const method = postId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(postPayload),
      });

      if (response.ok) {
        setFormStatus("success");
        setStatusMessage(postId ? "Post updated successfully!" : "New tutorial published successfully!");
        onPostsUpdated();
        setTimeout(() => {
          resetForm();
        }, 1500);
      } else {
        const data = await response.json();
        setFormStatus("error");
        setStatusMessage(data.error || "Failed to publish post.");
      }
    } catch (err) {
      setFormStatus("error");
      setStatusMessage("Network error. Unable to connect to server.");
    }
  };

  // Handle Post Deletion
  const handleDeletePost = async (id: string) => {
    setIsDeleting(true);
    const token = localStorage.getItem("thinkopedia_admin_token") || "";

    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (response.ok) {
        onPostsUpdated();
        setDeleteConfirmId(null);
      } else {
        alert("Failed to delete post.");
      }
    } catch (err) {
      alert("Error contacting server to delete post.");
    } finally {
      setIsDeleting(false);
    }
  };

  // Handle Smart AI Generator
  const generateAiContent = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setAiResult("");
    
    try {
      const response = await fetch("/api/admin/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: aiMode,
          topic: aiPrompt,
          keywords: aiKeywords,
          tone: aiTone
        }),
      });

      const data = await response.json();
      if (response.ok && data.result) {
        setAiResult(data.result);
      } else {
        setAiResult(`### Error\nFailed to generate content: ${data.error || "Server issue"}`);
      }
    } catch (error: any) {
      setAiResult(`### Error\nUnable to reach AI server API: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // Copy AI Result
  const copyToClipboard = () => {
    navigator.clipboard.writeText(aiResult);
    setCopiedResult(true);
    setTimeout(() => setCopiedResult(false), 2000);
  };

  // Inject AI Result into compose fields
  const injectAiIntoEditor = () => {
    if (!aiResult) return;
    
    // Attempt simple extraction
    const lines = aiResult.split("\n");
    let extractedTitle = aiPrompt;
    let mainBody = aiResult;

    const h1Line = lines.find(l => l.startsWith("# "));
    if (h1Line) {
      extractedTitle = h1Line.replace("# ", "").trim();
      mainBody = lines.filter(l => !l.startsWith("# ")).join("\n").trim();
    }

    setTitle(extractedTitle);
    setContent(mainBody);
    setExcerpt(aiPrompt + " guide generated automatically by Thinkopedia AI.");
    setTagsInput(aiKeywords || "AI");
    
    // Jump to editor tab and open composing
    setIsComposing(true);
    setActiveTab("posts");
  };

  // Add Newsletter subscriber manually
  const handleAddSubscriber = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubEmail || !newSubEmail.includes("@")) return;
    setSubscribers([newSubEmail, ...subscribers]);
    setTotalSubscribers(prev => prev + 1);
    setNewSubEmail("");
  };

  // Filter only custom dynamic posts (ones with timestamps/ids containing '-1' or not in static seeds)
  const isCustomPost = (post: Article) => {
    const staticIds = ["llm-fine-tuning-guide-2026", "mastering-react-19-serverless", "agentic-workflows-llm-agents-2026", "keyboard-only-developer-productivity-macos"];
    return !staticIds.includes(post.id);
  };

  const customPosts = articles.filter(isCustomPost);

  // Preset Unsplash images for easy visual selection
  const imagePresets = [
    { name: "Neural AI", url: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80" },
    { name: "React Web", url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80" },
    { name: "Abstract Agent", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80" },
    { name: "Coding Terminal", url: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=80" },
    { name: "Cyber Intel", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80" },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-violet-500 text-white shadow-lg mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="mt-6 text-center font-sans font-extrabold text-3xl tracking-tight text-slate-900">
            Thinkopedia Private Gateway
          </h2>
          <p className="mt-2 text-center text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
            Authorized admin entry only. Custom content publishing, SEO management, and server logs.
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl border border-slate-100 rounded-3xl sm:px-10">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Administrator Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/50 focus:outline-none focus:bg-white transition-all text-center tracking-widest font-mono"
                />
              </div>

              {loginError && (
                <div className="flex items-center space-x-2 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-medium">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full py-3 px-4 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <Unlock className="h-4.5 w-4.5" />
                    <span>Access Admin Portal</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Sidebar list with required labels and icons
  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "posts", label: "Posts / Blog", icon: FileText },
    { id: "ai-assistant", label: "Smart AI Writer", icon: Sparkles },
    { id: "aitools", label: "AI Tools Directory", icon: Cpu },
    { id: "resources", label: "Resource Library", icon: FileArchive },
    { id: "seo", label: "SEO Optimization", icon: Search },
    { id: "newsletter", label: "Newsletter Hub", icon: Mail },
    { id: "users", label: "User Management", icon: Users },
    { id: "ads-affiliate", label: "Ads & Affiliate", icon: Megaphone },
    { id: "settings", label: "Portal Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-row">
      
      {/* 1. LEFT SIDEBAR NAVIGATION */}
      <aside className={`bg-slate-900 text-slate-400 border-r border-slate-800 transition-all duration-300 z-30 flex flex-col justify-between shrink-0 ${
        sidebarCollapsed ? "w-16" : "w-64"
      } hidden md:flex`}>
        <div>
          {/* Logo Brand area */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div className={`flex items-center space-x-2.5 overflow-hidden ${sidebarCollapsed ? "justify-center w-full" : ""}`}>
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-blue-500 via-cyan-400 to-indigo-500 flex items-center justify-center text-white font-extrabold shadow-md shrink-0">
                T
              </div>
              {!sidebarCollapsed && (
                <span className="font-sans font-extrabold text-sm text-white tracking-wider uppercase">
                  Thinkopedia
                </span>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as AdminTab);
                    setIsComposing(false);
                  }}
                  className={`w-full flex items-center px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    active 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10" 
                      : "hover:bg-slate-800/80 hover:text-white"
                  } ${sidebarCollapsed ? "justify-center" : "space-x-3"}`}
                >
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          {!sidebarCollapsed && (
            <div className="p-3 bg-slate-800/50 rounded-xl text-[10px] space-y-1.5">
              <div className="flex items-center justify-between font-bold text-slate-300">
                <span>Storage Limit</span>
                <span>{(storageUsed / 50 * 100).toFixed(0)}%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(storageUsed / 50 * 100)}%` }} />
              </div>
              <div className="text-slate-500 text-[9px] flex items-center justify-between">
                <span>{storageUsed} GB used</span>
                <span>50 GB total</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-1.5">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white cursor-pointer transition-all"
              title="Collapse Menu"
            >
              <ArrowLeft className={`h-4 w-4 transition-transform ${sidebarCollapsed ? "rotate-180" : ""}`} />
            </button>
            {!sidebarCollapsed && (
              <button
                onClick={handleLogout}
                className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 hover:bg-rose-950/40 text-rose-400 hover:text-rose-300 rounded-xl text-xs font-bold transition-all cursor-pointer border border-transparent hover:border-rose-900/40"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* 2. MAIN CONTAINER AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* TOP NAVIGATION BAR */}
        <header className="bg-white border-b border-slate-200 h-16 shrink-0 flex items-center justify-between px-6 sticky top-0 z-20">
          {/* Left panel breadcrumbs */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <LayoutDashboard className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex items-center space-x-1.5 text-xs text-slate-500 font-bold">
              <span>Thinkopedia Admin</span>
              <span>/</span>
              <span className="text-slate-900 capitalize font-extrabold">{activeTab.replace("-", " ")}</span>
            </div>
          </div>

          {/* Right quick actions / Profile */}
          <div className="flex items-center space-x-4">
            {/* Quick Actions Panel */}
            <div className="relative group">
              <button 
                onClick={() => {
                  resetForm();
                  setIsComposing(true);
                  setActiveTab("posts");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Publish Tutorial</span>
              </button>
            </div>

            {/* Visit Blog System link */}
            <button
              onClick={() => onViewChange("blog")}
              className="text-xs font-bold text-slate-600 hover:text-blue-600 flex items-center space-x-1 border border-slate-200 px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50/50 transition-all cursor-pointer"
            >
              <Compass className="h-4 w-4" />
              <span className="hidden md:inline">Open Live Blog</span>
            </button>

            {/* Status light */}
            <div className="flex items-center space-x-2 border-l pl-4 border-slate-200">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
                  alt="Admin Avatar" 
                  className="h-8 w-8 rounded-full object-cover border border-slate-200"
                />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-extrabold text-slate-900 leading-none">Vanshika Sharma</p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Platform Architect</p>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE DYNAMIC TAB VIEWS */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          
          {/* VIEW: DASHBOARD OVERVIEW */}
          {activeTab === "dashboard" && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Executive Header Banner */}
              <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
                <div className="space-y-2 relative z-10">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-extrabold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full uppercase tracking-widest">
                      SYSTEM ONLINE
                    </span>
                  </div>
                  <h2 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight">
                    Welcome back, Administrator
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-xl font-medium leading-relaxed">
                    Thinkopedia learning networks are operating optimally. Content updates, AI tutor parameters, and analytical SEO metrics are ready for execution.
                  </p>
                </div>

                <div className="flex items-center gap-3 relative z-10 shrink-0">
                  <button
                    onClick={() => setActiveTab("ai-assistant")}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-blue-500/15 flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Sparkles className="h-4.5 w-4.5" />
                    <span>AI Assistant</span>
                  </button>
                  <button
                    onClick={() => {
                      resetForm();
                      setIsComposing(true);
                      setActiveTab("posts");
                    }}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-all border border-slate-700 cursor-pointer"
                  >
                    <span>New Content Outline</span>
                  </button>
                </div>
              </div>

              {/* DASHBOARD STATISTICS CARDS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* 1. Total Blog Posts */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Blog Posts</span>
                    <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <FileText className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-sans font-extrabold text-3xl text-slate-900 tracking-tight">{articles.length}</h3>
                    <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-bold mt-1.5">
                      <ArrowUpRight className="h-4 w-4" />
                      <span>+2 this week</span>
                    </div>
                  </div>
                </div>

                {/* 2. Platform Visitors */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Website Visitors</span>
                    <div className="h-9 w-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center group-hover:bg-cyan-600 group-hover:text-white transition-all duration-300">
                      <TrendingUp className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-sans font-extrabold text-3xl text-slate-900 tracking-tight">28,491</h3>
                    <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-bold mt-1.5">
                      <ArrowUpRight className="h-4 w-4" />
                      <span>+14.2% monthly</span>
                    </div>
                  </div>
                </div>

                {/* 3. Newsletter Subscribers */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Newsletter Subs</span>
                    <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-sans font-extrabold text-3xl text-slate-900 tracking-tight">{totalSubscribers.toLocaleString()}</h3>
                    <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-bold mt-1.5">
                      <ArrowUpRight className="h-4 w-4" />
                      <span>+180 new today</span>
                    </div>
                  </div>
                </div>

                {/* 4. Total Platform Revenue */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Affiliate & Ad Earnings</span>
                    <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                      <DollarSign className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-sans font-extrabold text-3xl text-slate-900 tracking-tight">${(earnings + adRevenue).toFixed(2)}</h3>
                    <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-bold mt-1.5">
                      <ArrowUpRight className="h-4 w-4" />
                      <span>+$320.15 earned</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* ANALYTICS SECTION: HIGH-FIDELITY CHARTS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Chart Area - 8 columns */}
                <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
                    <div>
                      <h3 className="font-sans font-bold text-base text-slate-800">Website Traffic & Learning Interest</h3>
                      <p className="text-slate-500 text-xs mt-0.5 font-medium">Daily session breakdown compared over the previous 7 days</p>
                    </div>
                    <div className="flex space-x-2 bg-slate-100 p-0.5 rounded-lg text-[10px] font-bold">
                      <span className="bg-white px-2.5 py-1 rounded-md text-slate-800 shadow-sm">Weekly</span>
                      <span className="px-2.5 py-1 text-slate-500 cursor-not-allowed">Monthly</span>
                    </div>
                  </div>

                  {/* Clean SVG interactive mock graph */}
                  <div className="relative h-64 w-full">
                    <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2"/>
                          <stop offset="100%" stopColor="#2563EB" stopOpacity="0"/>
                        </linearGradient>
                      </defs>
                      {/* Grid lines */}
                      <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
                      <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />

                      {/* Sparkline curve */}
                      <path 
                        d="M 10 180 Q 90 120 170 140 T 330 60 T 490 30" 
                        fill="none" 
                        stroke="#2563EB" 
                        strokeWidth="3.5" 
                        strokeLinecap="round"
                      />
                      {/* Gradient fill */}
                      <path 
                        d="M 10 180 Q 90 120 170 140 T 330 60 T 490 30 L 490 200 L 10 200 Z" 
                        fill="url(#chartGradient)" 
                      />

                      {/* Interactive dots */}
                      <circle cx="170" cy="140" r="5" fill="#2563EB" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="330" cy="60" r="5" fill="#2563EB" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="490" cy="30" r="5" fill="#2563EB" stroke="#ffffff" strokeWidth="2" />
                    </svg>

                    <div className="absolute top-2 left-[320px] bg-slate-900 text-white text-[10px] p-2 rounded-lg font-bold shadow-md">
                      <p className="opacity-75">Peak Day (Tuesday)</p>
                      <p className="text-xs text-cyan-400">4,821 Visitors</p>
                    </div>
                  </div>

                  {/* Graph labels */}
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 font-mono mt-4 border-t pt-3">
                    <span>JULY 02</span>
                    <span>JULY 03</span>
                    <span>JULY 04</span>
                    <span>JULY 05</span>
                    <span>JULY 06</span>
                    <span>JULY 07</span>
                    <span>JULY 08 (TODAY)</span>
                  </div>
                </div>

                {/* Device breakdown & Quick Actions - 4 columns */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Traffic Sources */}
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm">
                    <h3 className="font-sans font-bold text-sm text-slate-800 mb-4">Traffic Channel Share</h3>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
                          <span>Organic Search (Google)</span>
                          <span>62%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full rounded-full" style={{ width: "62%" }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
                          <span>Social (GitHub, Reddit)</span>
                          <span>24%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-cyan-500 h-full rounded-full" style={{ width: "24%" }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
                          <span>Direct Newsletter</span>
                          <span>14%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-violet-500 h-full rounded-full" style={{ width: "14%" }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Action Panel */}
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-3">
                    <h3 className="font-sans font-bold text-sm text-slate-800 flex items-center space-x-1.5 mb-1">
                      <Compass className="h-4.5 w-4.5 text-blue-500" />
                      <span>Admin Quick Steps</span>
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          resetForm();
                          setIsComposing(true);
                          setActiveTab("posts");
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 border rounded-2xl text-left cursor-pointer transition-all"
                      >
                        <FileText className="h-5 w-5 text-blue-500 mb-1.5" />
                        <span className="text-[11px] font-bold text-slate-700 block leading-tight">Create Post</span>
                      </button>

                      <button
                        onClick={() => setActiveTab("ai-assistant")}
                        className="p-3 bg-slate-50 hover:bg-slate-100 border rounded-2xl text-left cursor-pointer transition-all"
                      >
                        <Sparkles className="h-5 w-5 text-amber-500 mb-1.5" />
                        <span className="text-[11px] font-bold text-slate-700 block leading-tight">AI Copywriter</span>
                      </button>

                      <button
                        onClick={() => setActiveTab("seo")}
                        className="p-3 bg-slate-50 hover:bg-slate-100 border rounded-2xl text-left cursor-pointer transition-all"
                      >
                        <Search className="h-5 w-5 text-cyan-500 mb-1.5" />
                        <span className="text-[11px] font-bold text-slate-700 block leading-tight">Check SEO</span>
                      </button>

                      <button
                        onClick={() => setActiveTab("newsletter")}
                        className="p-3 bg-slate-50 hover:bg-slate-100 border rounded-2xl text-left cursor-pointer transition-all"
                      >
                        <Mail className="h-5 w-5 text-indigo-500 mb-1.5" />
                        <span className="text-[11px] font-bold text-slate-700 block leading-tight">Campaign</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* RECENT NOTIFICATION / ACTIVITY logs */}
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                  <h3 className="font-sans font-bold text-base text-slate-800">Admin Security & Activity Logs</h3>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 rounded-full uppercase tracking-wider">All systems operational</span>
                </div>
                <div className="divide-y divide-slate-100 text-xs text-slate-600">
                  <div className="py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="font-semibold text-slate-800">New Dynamic Post published</span>
                    </div>
                    <span className="text-slate-400 font-medium">Just now</span>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="font-semibold text-slate-800">Weekly automated server backup completed (52.4MB)</span>
                    </div>
                    <span className="text-slate-400 font-medium">2 hours ago</span>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 rounded-full bg-violet-500" />
                      <span className="font-semibold text-slate-800">24 new newsletter subscribers imported</span>
                    </div>
                    <span className="text-slate-400 font-medium">Today, 8:40 AM</span>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 rounded-full bg-amber-500" />
                      <span className="font-semibold text-slate-800">SEO Alert: Broken link scan cleared with 100% health</span>
                    </div>
                    <span className="text-slate-400 font-medium">Yesterday</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* VIEW: POSTS / BLOG MANAGEMENT */}
          {activeTab === "posts" && (
            <div className="space-y-8 animate-fadeIn">
              
              {!isComposing ? (
                <div className="space-y-6">
                  {/* Top Bar with stats and filter */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative w-full sm:w-80">
                      <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search posts or tags..."
                        value={adminSearchQuery}
                        onChange={(e) => setAdminSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
                      />
                    </div>
                    
                    <button
                      onClick={() => {
                        resetForm();
                        setIsComposing(true);
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
                    >
                      <Plus className="h-4.5 w-4.5" />
                      <span>Write New Post</span>
                    </button>
                  </div>

                  {/* Custom list of dynamic posts */}
                  <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                    <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Active Database Records ({articles.length} total posts, {customPosts.length} custom dynamic)
                      </span>
                      <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        Real-time file sync active
                      </span>
                    </div>

                    <table className="min-w-full divide-y divide-slate-200">
                      <thead className="bg-slate-50/50">
                        <tr>
                          <th scope="col" className="px-6 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Tutorial Article</th>
                          <th scope="col" className="px-6 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Folder Folder</th>
                          <th scope="col" className="px-6 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Identity Author</th>
                          <th scope="col" className="px-6 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date Published</th>
                          <th scope="col" className="px-6 py-3.5 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {articles
                          .filter(a => a.title.toLowerCase().includes(adminSearchQuery.toLowerCase()) || a.category.toLowerCase().includes(adminSearchQuery.toLowerCase()))
                          .map((post) => {
                            const isCustom = isCustomPost(post);
                            return (
                              <tr key={post.id} className="hover:bg-slate-50/55 transition-colors">
                                <td className="whitespace-nowrap px-6 py-4">
                                  <div className="flex items-center space-x-3">
                                    <img src={post.featuredImage} alt="" className="h-10 w-10 rounded-lg object-cover border" />
                                    <div className="max-w-xs md:max-w-md truncate">
                                      <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-900 truncate flex items-center space-x-1.5">
                                        <span>{post.title}</span>
                                        {isCustom && (
                                          <span className="text-[8px] bg-amber-50 text-amber-700 border border-amber-100 px-1 rounded font-bold uppercase tracking-wider">
                                            Custom
                                          </span>
                                        )}
                                      </h4>
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {post.tags.slice(0, 3).map((tag, i) => (
                                          <span key={i} className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md">
                                            #{tag}
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">
                                  <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full">
                                    {post.category}
                                  </span>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">
                                  <div className="flex items-center space-x-2 text-xs text-slate-600">
                                    <img src={post.author.avatar} alt="" className="h-5 w-5 rounded-full object-cover" />
                                    <span className="font-semibold">{post.author.name}</span>
                                  </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-xs text-slate-500 font-medium">
                                  {post.publishedDate}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-right text-xs font-medium">
                                  {isCustom ? (
                                    <div className="flex items-center justify-end space-x-2.5">
                                      <button
                                        onClick={() => startEditPost(post)}
                                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                                        title="Edit Content"
                                      >
                                        <Edit3 className="h-4 w-4" />
                                      </button>
                                      <button
                                        onClick={() => setDeleteConfirmId(post.id)}
                                        className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                                        title="Delete Permanently"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </button>
                                    </div>
                                  ) : (
                                    <span className="text-[10px] text-slate-400 italic">Core Seed Record</span>
                                  )}
                                </td>
                              </tr>
                            );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                /* WRITE COMPOSE FORM VIEW */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
                  
                  {/* LEFT FORM PANEL */}
                  <form onSubmit={handleFormSubmit} className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 space-y-6 shadow-sm">
                    <div className="flex items-center justify-between border-b pb-3">
                      <h3 className="font-sans font-bold text-lg text-slate-800 flex items-center space-x-2">
                        <FileText className="h-5 w-5 text-blue-500" />
                        <span>{postId ? "Update Custom Tutorial" : "Compose Thinkopedia Tutorial"}</span>
                      </h3>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="text-xs text-slate-500 hover:text-slate-800 font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back to Lists</span>
                      </button>
                    </div>

                    {/* Title */}
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Tutorial Title
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="The Ultimate Guide to..."
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all font-semibold"
                      />
                    </div>

                    {/* Grid for parameters */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Category */}
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          Category Folder
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all font-semibold"
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.name}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Reading Time */}
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          Reading Time
                        </label>
                        <input
                          type="text"
                          required
                          value={readingTime}
                          onChange={(e) => setReadingTime(e.target.value)}
                          placeholder="8 min read"
                          className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Excerpt */}
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Short Excerpt / Teaser
                      </label>
                      <textarea
                        rows={2}
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        placeholder="A compelling single-sentence teaser summarizing the logical takeaway..."
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all"
                      />
                    </div>

                    {/* Author Key */}
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Author Identity
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {Object.keys(AUTHORS).map((key) => {
                          const active = selectedAuthorKey === key;
                          return (
                            <button
                              type="button"
                              key={key}
                              onClick={() => setSelectedAuthorKey(key)}
                              className={`flex flex-col items-center p-3 rounded-2xl border transition-all text-center cursor-pointer ${
                                active
                                  ? "border-blue-600 bg-blue-50/40 text-blue-900 shadow-sm"
                                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                              }`}
                            >
                              <img src={AUTHORS[key].avatar} alt="" className="h-8 w-8 rounded-full object-cover mb-1.5" />
                              <span className="text-[10px] font-bold">{AUTHORS[key].name.split(" ")[1] || AUTHORS[key].name}</span>
                              <span className="text-[8px] text-slate-400 mt-0.5 font-medium truncate max-w-full">{AUTHORS[key].role.split(" ")[0]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Tags */}
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Tags (Comma-Separated)
                      </label>
                      <input
                        type="text"
                        value={tagsInput}
                        onChange={(e) => setTagsInput(e.target.value)}
                        placeholder="React 19, TypeScript, Frontend, WebAssembly"
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all"
                      />
                    </div>

                    {/* Featured Image Link */}
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Featured Cover Image (URL Link)
                      </label>
                      <input
                        type="text"
                        value={featuredImage}
                        onChange={(e) => setFeaturedImage(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all font-mono text-xs"
                      />
                      {/* Presets */}
                      <div className="mt-2 flex flex-wrap gap-2 items-center">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mr-1">Presets:</span>
                        {imagePresets.map((img, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setFeaturedImage(img.url)}
                            className="text-[10px] font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg px-2 py-1 transition-all cursor-pointer"
                          >
                            {img.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Markdown Content */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Post Content (Markdown format supported)
                        </label>
                        <div className="flex space-x-1 bg-slate-100 p-0.5 rounded-lg border text-[10px] font-bold">
                          <button
                            type="button"
                            onClick={() => setPreviewMode(false)}
                            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${!previewMode ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                          >
                            Editor
                          </button>
                          <button
                            type="button"
                            onClick={() => setPreviewMode(true)}
                            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${previewMode ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                          >
                            Visual Preview
                          </button>
                        </div>
                      </div>

                      {!previewMode ? (
                        <textarea
                          required
                          rows={15}
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          placeholder="### 1. Introduction...&#10;&#10;Use standard markdown formatting here. Standard coding highlights are auto-parsed."
                          className="w-full px-4 py-3 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all font-mono text-xs sm:text-sm leading-relaxed"
                        />
                      ) : (
                        <div className="border border-slate-200 rounded-2xl p-4 sm:p-6 bg-slate-50/30 overflow-y-auto max-h-[450px] markdown-body prose prose-slate leading-relaxed text-sm">
                          {content ? (
                            <ReactMarkdown>{content}</ReactMarkdown>
                          ) : (
                            <p className="text-slate-400 text-xs italic">Nothing written to preview yet. Start typing in the 'Editor' tab.</p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* FORM SUBMISSION MESSAGE */}
                    {formStatus === "success" && (
                      <div className="flex items-center space-x-2 p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-medium">
                        <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>{statusMessage}</span>
                      </div>
                    )}
                    {formStatus === "error" && (
                      <div className="flex items-center space-x-2 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-medium">
                        <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>{statusMessage}</span>
                      </div>
                    )}

                    {/* SUBMIT BUTTON */}
                    <div className="flex items-center space-x-3 pt-4 border-t border-slate-100">
                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className={`w-full py-3 px-4 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2 ${
                          postId ? "bg-amber-600 hover:bg-amber-700 shadow-amber-600/10" : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/10"
                        }`}
                      >
                        {formStatus === "submitting" ? (
                          <>
                            <RefreshCw className="h-4 w-4 animate-spin" />
                            <span>Publishing Changes...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-4.5 w-4.5" />
                            <span>{postId ? "Save Content Changes" : "Publish Tutorial Live"}</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>

                  {/* RIGHT SIDE LIVE MOCKUP PREVIEW */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm sticky top-24">
                      
                      {/* SEO Score indicators */}
                      <div className="border border-slate-200/80 rounded-2xl p-4 bg-slate-50 mb-6 space-y-3">
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-1">
                          <Compass className="h-4 w-4 text-blue-500" />
                          <span>AI SEO Score Calculator</span>
                        </h4>
                        
                        <div className="grid grid-cols-2 gap-4 pt-1">
                          <div className="p-3 bg-white rounded-xl border border-slate-100 text-center">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Title Score</span>
                            <span className={`text-xl font-extrabold block mt-1 ${seoTitleScore >= 80 ? "text-emerald-600" : "text-amber-600"}`}>{seoTitleScore}/100</span>
                          </div>
                          <div className="p-3 bg-white rounded-xl border border-slate-100 text-center">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Body Score</span>
                            <span className={`text-xl font-extrabold block mt-1 ${seoContentScore >= 80 ? "text-emerald-600" : "text-amber-600"}`}>{seoContentScore}/100</span>
                          </div>
                        </div>

                        <div className="text-[10px] text-slate-500 font-medium">
                          Target Keyword: <span className="font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{seoTargetKeyword}</span>
                        </div>
                      </div>

                      <h3 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-wider mb-4 flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>Live Feed Card Mockup</span>
                      </h3>

                      <div className="border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all flex flex-col bg-white">
                        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-100">
                          <img
                            src={featuredImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80"}
                            alt="Cover preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80";
                            }}
                          />
                          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[9px] font-extrabold text-slate-800 px-2.5 py-1 rounded-full shadow-sm">
                            {category}
                          </span>
                        </div>

                        <div className="p-4">
                          <div className="flex items-center space-x-2 text-[9px] text-slate-400 font-bold font-mono uppercase tracking-widest mb-1.5">
                            <span>JUST NOW</span>
                            <span>•</span>
                            <span>{readingTime}</span>
                          </div>

                          <h3 className="font-sans font-bold text-base text-slate-800 tracking-tight leading-snug line-clamp-2">
                            {title || "Enter a compelling title..."}
                          </h3>

                          <p className="text-slate-500 text-xs leading-relaxed mt-2 line-clamp-2">
                            {excerpt || (content ? content.slice(0, 100).replace(/[#*`_]+/g, "") + "..." : "Enter summary excerpt or type content to generate dynamic teaser...")}
                          </p>
                        </div>

                        <div className="px-4 py-3 border-t border-slate-50 bg-slate-50/20 flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-2">
                            <img
                              src={AUTHORS[selectedAuthorKey]?.avatar || AUTHORS.alex.avatar}
                              alt=""
                              className="h-5 w-5 rounded-full object-cover border"
                            />
                            <span className="text-[10px] font-bold text-slate-600">{AUTHORS[selectedAuthorKey]?.name || AUTHORS.alex.name}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* VIEW: SMART AI WRITER (GEMINI DRIVEN!) */}
          {activeTab === "ai-assistant" && (
            <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
              
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center space-x-3 border-b pb-4">
                  <div className="h-10 w-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/10 shrink-0 animate-pulse">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-sans font-bold text-lg text-slate-800">Thinkopedia Smart AI Copywriter</h2>
                    <p className="text-slate-500 text-xs font-medium">Generate production-ready blog articles, SEO metadata, or post outlines powered by Gemini 3.5 Flash</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column Controls */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Target Topic or Blog Title
                      </label>
                      <input
                        type="text"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g. Master React 19 Actions and UseOptimistic"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Target Keywords (Comma Separated)
                      </label>
                      <input
                        type="text"
                        value={aiKeywords}
                        onChange={(e) => setAiKeywords(e.target.value)}
                        placeholder="React 19, Actions, useActionState, webdev"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          Writer Tone
                        </label>
                        <select
                          value={aiTone}
                          onChange={(e) => setAiTone(e.target.value)}
                          className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-slate-50/20 focus:outline-none focus:bg-white transition-all font-semibold"
                        >
                          <option>Professional & Authoritative</option>
                          <option>Conversational & Easy</option>
                          <option>Brutally Technical & Academic</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          Generation Mode
                        </label>
                        <div className="flex bg-slate-100 p-0.5 rounded-lg border text-[11px] font-bold">
                          <button
                            type="button"
                            onClick={() => setAiMode("article")}
                            className={`flex-1 py-1.5 rounded-md transition-all ${aiMode === "article" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                          >
                            Article
                          </button>
                          <button
                            type="button"
                            onClick={() => setAiMode("seo")}
                            className={`flex-1 py-1.5 rounded-md transition-all ${aiMode === "seo" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
                          >
                            SEO
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isGenerating || !aiPrompt.trim()}
                      onClick={generateAiContent}
                      className="w-full py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                          <span>Gemini is composing content...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4.5 w-4.5 text-amber-400" />
                          <span>Execute AI Content Generation</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Right Column Result */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[300px]">
                    <div>
                      <div className="flex items-center justify-between border-b pb-2 mb-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Generation Output</span>
                        {aiResult && (
                          <div className="flex space-x-1.5">
                            <button
                              onClick={copyToClipboard}
                              className="text-[10px] text-slate-500 hover:text-slate-800 font-bold flex items-center space-x-1 cursor-pointer bg-white px-2 py-1 rounded border shadow-sm"
                            >
                              <Clipboard className="h-3 w-3" />
                              <span>{copiedResult ? "Copied!" : "Copy Raw"}</span>
                            </button>
                            <button
                              onClick={injectAiIntoEditor}
                              className="text-[10px] text-blue-600 hover:text-blue-700 font-bold flex items-center space-x-1 cursor-pointer bg-white px-2 py-1 rounded border border-blue-100 shadow-sm"
                            >
                              <Plus className="h-3 w-3" />
                              <span>Inject in Editor</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="prose prose-slate text-xs sm:text-sm overflow-y-auto max-h-[350px] leading-relaxed select-text">
                        {aiResult ? (
                          <ReactMarkdown>{aiResult}</ReactMarkdown>
                        ) : (
                          <div className="text-center py-12 text-slate-400 space-y-2">
                            <Terminal className="h-10 w-10 text-slate-300 mx-auto" />
                            <p className="text-xs italic font-semibold">Enter a compelling topic, keywords, and click Generate to run server-side Gemini.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* VIEW: AI TOOLS DIRECTORY MANAGEMENT */}
          {activeTab === "aitools" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-800">Platform AI Tools Directory</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Manage curated lists of developer and machine learning tools displayed on Thinkopedia.</p>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-md transition-all cursor-pointer">
                    + Add New AI Tool
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Tool item 1 */}
                  <div className="border border-slate-200 p-4 rounded-2xl bg-slate-50/50 hover:shadow-lg transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 font-extrabold px-2 py-0.5 rounded-md uppercase">Vetted Tool</span>
                      <span className="text-xs font-bold text-slate-400">4.9 ★</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                        V
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 leading-tight">Vercel AI SDK</h4>
                        <p className="text-slate-500 text-[11px] font-medium">Framework-agnostic toolkit for building AI apps</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t flex items-center justify-between text-xs">
                      <span className="text-blue-600 font-extrabold">Open Source</span>
                      <span className="text-slate-400">Listed 1m ago</span>
                    </div>
                  </div>

                  {/* Tool item 2 */}
                  <div className="border border-slate-200 p-4 rounded-2xl bg-slate-50/50 hover:shadow-lg transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 font-extrabold px-2 py-0.5 rounded-md uppercase">Vetted Tool</span>
                      <span className="text-xs font-bold text-slate-400">4.8 ★</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                        G
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 leading-tight">Google AI Studio</h4>
                        <p className="text-slate-500 text-[11px] font-medium">Rapid prototyping platform for Gemini models</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t flex items-center justify-between text-xs">
                      <span className="text-blue-600 font-extrabold">Free / Tiered</span>
                      <span className="text-slate-400">Listed 1m ago</span>
                    </div>
                  </div>

                  {/* Tool item 3 */}
                  <div className="border border-slate-200 p-4 rounded-2xl bg-slate-50/50 hover:shadow-lg transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 font-extrabold px-2 py-0.5 rounded-md uppercase">Affiliate tool</span>
                      <span className="text-xs font-bold text-slate-400">4.7 ★</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 bg-indigo-950 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                        H
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 leading-tight">HuggingFace Spaces</h4>
                        <p className="text-slate-500 text-[11px] font-medium">Deploy and showcase ML web applications</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t flex items-center justify-between text-xs">
                      <span className="text-blue-600 font-extrabold">Free Tier</span>
                      <span className="text-slate-400">Listed 1m ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: RESOURCES LIBRARY */}
          {activeTab === "resources" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-800">Resource Library & Assets</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Manage learning PDFs, cheat sheets, checklists, and code downloads.</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-500 font-bold">Upload Storage:</span>
                    <span className="text-xs bg-slate-100 text-slate-700 font-extrabold px-2 py-1 rounded">{storageUsed} GB / 50 GB</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="border p-4 rounded-2xl bg-slate-50 hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <FileArchive className="h-8 w-8 text-blue-500 mb-2" />
                      <h4 className="font-bold text-xs sm:text-sm text-slate-800 leading-snug">React 19 Hooks PDF</h4>
                      <p className="text-slate-400 text-[10px] mt-1 font-mono">Size: 4.8MB • Format: PDF</p>
                    </div>
                    <div className="mt-4 pt-2 border-t text-[11px] font-bold text-slate-500 flex items-center justify-between">
                      <span>1,420 Downloads</span>
                      <span className="text-blue-600 cursor-pointer hover:underline">Download</span>
                    </div>
                  </div>

                  <div className="border p-4 rounded-2xl bg-slate-50 hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <FileArchive className="h-8 w-8 text-violet-500 mb-2" />
                      <h4 className="font-bold text-xs sm:text-sm text-slate-800 leading-snug">Transformer Math Pack</h4>
                      <p className="text-slate-400 text-[10px] mt-1 font-mono">Size: 12.2MB • Format: ZIP</p>
                    </div>
                    <div className="mt-4 pt-2 border-t text-[11px] font-bold text-slate-500 flex items-center justify-between">
                      <span>980 Downloads</span>
                      <span className="text-blue-600 cursor-pointer hover:underline">Download</span>
                    </div>
                  </div>

                  <div className="border p-4 rounded-2xl bg-slate-50 hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <FileArchive className="h-8 w-8 text-cyan-500 mb-2" />
                      <h4 className="font-bold text-xs sm:text-sm text-slate-800 leading-snug">LLM Fine-tuning Cheat Sheet</h4>
                      <p className="text-slate-400 text-[10px] mt-1 font-mono">Size: 2.1MB • Format: PDF</p>
                    </div>
                    <div className="mt-4 pt-2 border-t text-[11px] font-bold text-slate-500 flex items-center justify-between">
                      <span>2,840 Downloads</span>
                      <span className="text-blue-600 cursor-pointer hover:underline">Download</span>
                    </div>
                  </div>

                  <div className="border border-dashed border-slate-300 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-50/50 cursor-pointer transition-all">
                    <Plus className="h-6 w-6 text-slate-400 mb-2" />
                    <span className="text-xs font-bold text-slate-700 block">Upload Resource File</span>
                    <span className="text-[10px] text-slate-400 mt-1 block">Drag and drop file here</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: SEO OPTIMIZATION DASHBOARD */}
          {activeTab === "seo" && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Score panel */}
                <div className="bg-white border p-6 rounded-3xl shadow-sm text-center flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-500 uppercase tracking-wider block mb-4">Overall Domain SEO Score</h3>
                    <div className="relative inline-flex items-center justify-center">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle cx="64" cy="64" r="54" stroke="#f1f5f9" strokeWidth="10" fill="transparent" />
                        <circle cx="64" cy="64" r="54" stroke="#10b981" strokeWidth="10" fill="transparent" 
                                strokeDasharray="339.29" strokeDashoffset="33.9" />
                      </svg>
                      <span className="absolute text-2xl font-extrabold text-slate-800">91/100</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-400 mt-4 leading-relaxed font-medium">
                    Google core web vitals and desktop load times are rated as "Excellent" (0.4s response).
                  </p>
                </div>

                {/* Focus Keyword checklist */}
                <div className="bg-white border p-6 rounded-3xl shadow-sm md:col-span-2 space-y-4">
                  <h3 className="font-sans font-bold text-base text-slate-800">Domain SEO Optimization Checklist</h3>
                  <div className="divide-y divide-slate-100 text-xs text-slate-600 space-y-3">
                    <div className="flex items-center space-x-3 pt-3">
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                      <span className="font-semibold text-slate-700">XML sitemaps generated and pinged successfully to Google Search Console</span>
                    </div>

                    <div className="flex items-center space-x-3 pt-3">
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                      <span className="font-semibold text-slate-700">Robots.txt rules optimized for AI models scraping compliance</span>
                    </div>

                    <div className="flex items-center space-x-3 pt-3">
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                      <span className="font-semibold text-slate-700">All featured image assets compressed and equipped with alt texts</span>
                    </div>

                    <div className="flex items-center space-x-3 pt-3">
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                      <span className="font-semibold text-slate-700">Page speed scores in acceptable green ranges (LCP &lt; 2.5s)</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* VIEW: NEWSLETTER HUB */}
          {activeTab === "newsletter" && (
            <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-800">Newsletter Campaign Console</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Send technical updates, newly published dynamic tutorials, and curate announcements.</p>
                  </div>
                  <span className="text-xs bg-slate-100 font-extrabold px-3 py-1 rounded text-slate-700">
                    {totalSubscribers.toLocaleString()} Active Contacts
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Campaign builder */}
                  <form onSubmit={handleAddSubscriber} className="space-y-4">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Add Subscriber Manually</h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={newSubEmail}
                        onChange={(e) => setNewSubEmail(e.target.value)}
                        placeholder="developer@example.com"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                    >
                      Subscribe Contact
                    </button>
                  </form>

                  {/* Active segment subscriber lists */}
                  <div className="border border-slate-100 p-4 rounded-2xl bg-slate-50">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Recently Subscribed Users</h4>
                    <div className="space-y-2 text-xs text-slate-700">
                      {subscribers.map((sub, idx) => (
                        <div key={idx} className="flex items-center justify-between py-1 border-b border-slate-200/50 last:border-0">
                          <span className="font-mono">{sub}</span>
                          <span className="text-[10px] text-slate-400 font-semibold">Active</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: USER MANAGEMENT */}
          {activeTab === "users" && (
            <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
                <div className="border-b pb-4 mb-6">
                  <h3 className="font-sans font-bold text-base text-slate-800">Team Identities & Role Permissions</h3>
                  <p className="text-slate-500 text-xs mt-0.5">Configure access parameters for administrators, authors, and contributors.</p>
                </div>

                <div className="space-y-4">
                  {Object.keys(AUTHORS).map((key) => {
                    const auth = AUTHORS[key];
                    return (
                      <div key={key} className="flex flex-col sm:flex-row items-center justify-between p-4 border rounded-2xl bg-slate-50/40 gap-4">
                        <div className="flex items-center space-x-3 text-left">
                          <img src={auth.avatar} alt="" className="h-10 w-10 rounded-full object-cover border" />
                          <div>
                            <h4 className="font-bold text-sm text-slate-900 leading-tight">{auth.name}</h4>
                            <p className="text-slate-500 text-[11px] font-medium leading-normal">{auth.role}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-extrabold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full uppercase tracking-wider">
                            Super Admin
                          </span>
                          <span className="text-[10px] font-extrabold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full uppercase tracking-wider">
                            Author Access
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* VIEW: ADS AND AFFILIATE */}
          {activeTab === "ads-affiliate" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Earnings card */}
                <div className="bg-white border p-6 rounded-3xl shadow-sm flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-800">Affiliate Placements Program</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Integrate curated developer resources, tool discounts, and earn commissions.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl border">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Product Clicks</span>
                      <span className="text-lg font-extrabold text-slate-800 mt-1 block">4,820 clicks</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Commissions</span>
                      <span className="text-lg font-extrabold text-emerald-600 mt-1 block">${earnings.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Google AdSense or sponsor ads */}
                <div className="bg-white border p-6 rounded-3xl shadow-sm flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-800">Sponsor Advertisements</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Monitor Google AdSense blocks, sponsorship logs, and performance.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl border">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Impressions</span>
                      <span className="text-lg font-extrabold text-slate-800 mt-1 block">148,290</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Ad Revenue</span>
                      <span className="text-lg font-extrabold text-emerald-600 mt-1 block">${adRevenue.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* VIEW: PORTAL SETTINGS */}
          {activeTab === "settings" && (
            <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-6">
                <div className="border-b pb-4">
                  <h3 className="font-sans font-bold text-base text-slate-800">Thinkopedia Master Configuration</h3>
                  <p className="text-slate-500 text-xs mt-0.5">Manage credentials, API connectivity key records, and platform metadata.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Platform Identity Domain</label>
                    <input
                      type="text"
                      disabled
                      value="https://thinkopedia.ai"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl bg-slate-50 text-slate-500 font-mono"
                    />
                  </div>

                  <div className="pt-4 border-t flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">Two-Factor Authentication</h4>
                      <p className="text-[11px] text-slate-400 font-medium">Keep administrator portal gates secure with visual MFA authentication prompts</p>
                    </div>
                    <span className="text-[10px] font-extrabold text-slate-400 bg-slate-100 px-2 py-1 rounded">Inactive (Demo)</span>
                  </div>

                  <div className="pt-4 border-t flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">Server Backups</h4>
                      <p className="text-[11px] text-slate-400 font-medium">Automated hourly backup archives synced directly to local private folders</p>
                    </div>
                    <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Hourly sync on</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* MOBILE HAMBURGER SIDEBAR OVERLAY */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div 
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" 
          />
          <aside className="relative bg-slate-900 text-slate-400 w-64 p-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="font-sans font-extrabold text-sm text-white tracking-wider uppercase">Thinkopedia Admin</span>
                <button 
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </div>

              <nav className="space-y-1.5">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id as AdminTab);
                        setMobileSidebarOpen(false);
                        setIsComposing(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                        active ? "bg-blue-600 text-white" : "hover:bg-slate-800"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-2.5 bg-rose-950/20 text-rose-400 border border-rose-900/40 font-bold text-xs rounded-xl transition-all flex items-center justify-center space-x-1.5"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </button>
          </aside>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 w-full max-w-sm text-center shadow-2xl relative">
            <div className="h-12 w-12 rounded-full bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="h-6 w-6" />
            </div>

            <h3 className="font-sans font-bold text-lg text-slate-900 tracking-tight">Delete Dynamic Post?</h3>
            <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
              Are you sure you want to permanently delete this tutorial? This action cannot be undone and will remove the content from Thinkopedia's database.
            </p>

            <div className="mt-6 flex space-x-3">
              <button
                disabled={isDeleting}
                onClick={() => handleDeletePost(deleteConfirmId)}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Yes, Delete Post"}
              </button>
              <button
                disabled={isDeleting}
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
