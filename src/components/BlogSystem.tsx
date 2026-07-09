import React, { useState, useEffect } from "react";
import { 
  Calendar, Clock, ArrowLeft, ArrowRight, Share2, 
  MessageSquare, ThumbsUp, ChevronRight, User, Check, Mail, Heart, Sparkles, BookOpen
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { ARTICLES, Article, Comment, AUTHORS } from "../types";

interface BlogSystemProps {
  onViewChange: (view: string) => void;
  selectedPostId: string | null;
  onPostSelect: (id: string | null) => void;
  articles?: Article[];
}

export default function BlogSystem({
  onViewChange,
  selectedPostId,
  onPostSelect,
  articles: propArticles,
}: BlogSystemProps) {
  const [articles, setArticles] = useState<Article[]>(() => propArticles || ARTICLES);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (propArticles) {
      setArticles(propArticles);
    }
  }, [propArticles]);


  // Comments form state
  const [newCommentName, setNewCommentName] = useState("");
  const [newCommentText, setNewCommentText] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Social share states
  const [shareToast, setShareToast] = useState(false);
  const [likedArticles, setLikedArticles] = useState<Record<string, boolean>>({});

  // Trigger scroll progress bar when reading an article
  useEffect(() => {
    if (!selectedPostId) {
      setScrollProgress(0);
      return;
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.pageYOffset / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [selectedPostId]);

  // Find active article
  const activeArticle = articles.find((a) => a.id === selectedPostId);

  // Filter articles based on tag and search
  const filteredArticles = articles.filter((a) => {
    const matchesTag = selectedTag ? a.tags.includes(selectedTag) : true;
    const matchesSearch = searchQuery
      ? a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;
    return matchesTag && matchesSearch;
  });

  // Extract unique tags from articles for a tag cloud
  const allTags = Array.from(new Set(articles.flatMap((a) => a.tags)));

  // Handle Likes
  const handleLike = (articleId: string) => {
    const isAlreadyLiked = likedArticles[articleId];
    setLikedArticles((prev) => ({ ...prev, [articleId]: !isAlreadyLiked }));
    setArticles((prev) =>
      prev.map((a) => {
        if (a.id === articleId) {
          return {
            ...a,
            likes: isAlreadyLiked ? a.likes - 1 : a.likes + 1,
          };
        }
        return a;
      })
    );
  };

  // Handle Comment Submission
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPostId || !newCommentName.trim() || !newCommentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      author: newCommentName,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80", // Default avatar
      date: "Just now",
      content: newCommentText,
    };

    setArticles((prev) =>
      prev.map((a) => {
        if (a.id === selectedPostId) {
          return {
            ...a,
            commentsList: [newComment, ...a.commentsList],
          };
        }
        return a;
      })
    );

    setNewCommentName("");
    setNewCommentText("");
    setSuccessMessage("Thank you! Your comment has been posted successfully.");
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  // Copy article link to clipboard (simulation)
  const handleShare = () => {
    setShareToast(true);
    navigator.clipboard?.writeText(window.location.href);
    setTimeout(() => setShareToast(false), 2500);
  };

  // Navigation between next/prev posts
  const getPrevNextArticles = () => {
    if (!selectedPostId) return { prev: null, next: null };
    const idx = articles.findIndex((a) => a.id === selectedPostId);
    return {
      prev: idx > 0 ? articles[idx - 1] : null,
      next: idx < articles.length - 1 ? articles[idx + 1] : null,
    };
  };

  const { prev: prevPost, next: nextPost } = getPrevNextArticles();

  // Related posts (same category or shared tags)
  const relatedPosts = activeArticle
    ? articles.filter((a) => a.id !== activeArticle.id && (a.category === activeArticle.category || a.tags.some(t => activeArticle.tags.includes(t)))).slice(0, 2)
    : [];

  return (
    <div className="bg-slate-50/50 min-h-screen pb-16">
      
      {/* 1. STICKY READING PROGRESS BAR */}
      {selectedPostId && (
        <div className="fixed top-16 left-0 right-0 h-1 bg-slate-100 z-50">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-500 transition-all duration-100" 
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      )}

      {/* RENDER VIEW 1: ARTICLE READER MODE */}
      {selectedPostId && activeArticle ? (
        <article className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fadeIn" id="article-reader-container">
          
          {/* Breadcrumbs */}
          <div className="mb-6 flex items-center space-x-2 text-xs text-slate-500 font-medium" id="breadcrumbs">
            <button onClick={() => onPostSelect(null)} className="hover:text-blue-600 transition-all">Home</button>
            <ChevronRight className="h-3 w-3 text-slate-300" />
            <span className="hover:text-blue-600 cursor-pointer">{activeArticle.category}</span>
            <ChevronRight className="h-3 w-3 text-slate-300" />
            <span className="text-slate-400 line-clamp-1">{activeArticle.title}</span>
          </div>

          {/* BACK TO LIST BUTTON */}
          <button
            onClick={() => onPostSelect(null)}
            className="group mb-8 inline-flex items-center space-x-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-all cursor-pointer"
            id="back-to-blog-list-btn"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Tutorials</span>
          </button>

          {/* ARTICLE GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT / CENTER COLUMN: MAIN CONTENT */}
            <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 sm:p-8" id="article-main-body">
              
              {/* Category tag */}
              <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50/80 px-2.5 py-1 rounded-full mb-4">
                {activeArticle.category}
              </span>

              <h1 className="font-sans font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight mb-4">
                {activeArticle.title}
              </h1>

              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6 italic border-l-2 border-slate-300 pl-4">
                {activeArticle.excerpt}
              </p>

              {/* Author & Dates bar */}
              <div className="flex flex-wrap items-center justify-between border-y border-slate-100 py-4 mb-8 gap-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={activeArticle.author.avatar}
                    alt={activeArticle.author.name}
                    className="h-11 w-11 rounded-full object-cover border border-slate-100"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{activeArticle.author.name}</h4>
                    <p className="text-xs text-slate-500">{activeArticle.author.role}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-xs text-slate-500 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>Published: {activeArticle.publishedDate}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{activeArticle.readingTime}</span>
                  </div>
                </div>
              </div>

              {/* FEATURED IMAGE */}
              <div className="mb-8 rounded-xl overflow-hidden aspect-[16/9] border border-slate-100 shadow-inner">
                <img
                  src={activeArticle.featuredImage}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CORE MARKDOWN RENDER */}
              <div className="markdown-body prose max-w-none text-slate-800 space-y-6 text-sm sm:text-base leading-relaxed" id="article-markdown-prose">
                <ReactMarkdown>{activeArticle.content}</ReactMarkdown>
              </div>

              {/* ARTICLE FOOTER ACTIONS (Likes, Shares, Tags) */}
              <div className="mt-12 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  {/* Like Button */}
                  <button
                    onClick={() => handleLike(activeArticle.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      likedArticles[activeArticle.id]
                        ? "bg-red-50 border-red-200 text-red-600"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${likedArticles[activeArticle.id] ? "fill-red-500 text-red-500" : ""}`} />
                    <span>{activeArticle.likes} Likes</span>
                  </button>

                  {/* Share button */}
                  <button
                    onClick={handleShare}
                    className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>Share Link</span>
                  </button>
                  
                  {shareToast && (
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full animate-fadeIn">
                      Link copied!
                    </span>
                  )}
                </div>

                {/* Display tags */}
                <div className="flex flex-wrap gap-1.5">
                  {activeArticle.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* AD PLACEMENT INSIDE THE ARTICLE (ELEGANT MONETIZATION) */}
              <div className="my-8 p-6 rounded-2xl border border-dashed border-blue-200 bg-gradient-to-tr from-blue-50/30 to-cyan-50/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Thinkopedia Premium Plus</h4>
                    <p className="text-xs text-slate-500">Get unlimited access to AI Sandboxes & Prompt Libraries.</p>
                  </div>
                </div>
                <button
                  onClick={() => onViewChange("ai-tutor")}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shadow-md transition-all shrink-0"
                >
                  Join Membership
                </button>
              </div>

              {/* COMMENTS MODULE */}
              <div className="mt-12 pt-8 border-t border-slate-100" id="comments-module">
                <h3 className="font-sans font-bold text-xl text-slate-900 mb-6 flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-slate-400" />
                  <span>Discussion ({activeArticle.commentsList.length})</span>
                </h3>

                {/* Success Banner */}
                {successMessage && (
                  <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-medium animate-fadeIn">
                    {successMessage}
                  </div>
                )}

                {/* Comment writing Form */}
                <form onSubmit={handleCommentSubmit} className="mb-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={newCommentName}
                      onChange={(e) => setNewCommentName(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Join the discussion... Type your comment, code questions, or feedback here."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Post Comment
                  </button>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                  {activeArticle.commentsList.length === 0 ? (
                    <p className="text-slate-500 text-xs italic">No comments posted yet. Start the conversation!</p>
                  ) : (
                    activeArticle.commentsList.map((comment) => (
                      <div key={comment.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/40 flex items-start space-x-3 text-sm animate-fadeIn">
                        <img
                          src={comment.avatar}
                          alt={comment.author}
                          className="h-9 w-9 rounded-full object-cover border border-slate-100"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-bold text-slate-800">{comment.author}</h4>
                            <span className="text-[10px] text-slate-400 font-medium">{comment.date}</span>
                          </div>
                          <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">{comment.content}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* PREVIOUS & NEXT ARTICLES */}
              <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between gap-4" id="prev-next-nav">
                {prevPost ? (
                  <button
                    onClick={() => { onPostSelect(prevPost.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="flex-1 text-left p-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all cursor-pointer max-w-[48%]"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Previous Article</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-1 mt-1">{prevPost.title}</span>
                  </button>
                ) : <div className="flex-1 max-w-[48%]" />}

                {nextPost ? (
                  <button
                    onClick={() => { onPostSelect(nextPost.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="flex-1 text-right p-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all cursor-pointer max-w-[48%]"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Next Article</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-1 mt-1">{nextPost.title}</span>
                  </button>
                ) : <div className="flex-1 max-w-[48%]" />}
              </div>

            </div>

            {/* RIGHT SIDEBAR COLUMN: TABLE OF CONTENTS, AUTHOR CARD, RELATED POSTS */}
            <div className="lg:col-span-4 space-y-6" id="article-right-sidebar">
              
              {/* Table of Contents Sticky Box */}
              <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sticky top-24 shadow-sm">
                <h3 className="font-sans font-bold text-sm text-slate-900 uppercase tracking-wider mb-3">
                  Table of Contents
                </h3>
                <nav className="space-y-2.5">
                  {activeArticle.tableOfContents.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start space-x-2 text-xs text-slate-600 hover:text-blue-600 cursor-pointer font-medium"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </nav>
              </div>

              {/* Author bio card */}
              <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                <h3 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">
                  About the Author
                </h3>
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src={activeArticle.author.avatar}
                    alt={activeArticle.author.name}
                    className="h-12 w-12 rounded-full object-cover border border-slate-100"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{activeArticle.author.name}</h4>
                    <p className="text-xs text-blue-600 font-semibold">{activeArticle.author.role}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {activeArticle.author.bio}
                </p>
              </div>

              {/* Related posts */}
              {relatedPosts.length > 0 && (
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">
                    Related Articles
                  </h3>
                  <div className="space-y-4">
                    {relatedPosts.map((post) => (
                      <div
                        key={post.id}
                        onClick={() => { onPostSelect(post.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        className="group flex space-x-3 cursor-pointer items-start"
                      >
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="h-14 w-14 rounded-lg object-cover shrink-0 border border-slate-100 shadow-inner"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {post.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-medium block mt-1">{post.readingTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Elegant newsletter box */}
              <div className="bg-gradient-to-tr from-slate-900 to-slate-800 text-white rounded-2xl p-5 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
                <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-blue-400 mb-1">Weekly Insights</h4>
                <h3 className="font-sans font-bold text-base text-white leading-tight mb-2">Join 100k+ Technology Builders</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Get the latest machine learning models, programming patterns, and automation tips directly in your inbox.
                </p>
                <form 
                  onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing to Thinkopedia Weekly!"); }}
                  className="flex flex-col space-y-2"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter email"
                    className="w-full px-3.5 py-2.5 text-xs bg-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-white/5"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Subscribe Free
                  </button>
                </form>
              </div>

            </div>

          </div>

        </article>
      ) : (
        /* RENDER VIEW 2: ALL ARTICLES LISTING / EXPLORE MODE */
        <section id="blog-listing-container" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          
          {/* Header titles */}
          <div className="mb-10 text-center sm:text-left">
            <h2 className="font-sans font-bold text-3xl text-slate-900 tracking-tight">
              Premium Tutorials & Tech Guides
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Deep, logical walkthroughs designed to transfer production-ready skills, and bypass standard theory noise.
            </p>
          </div>

          {/* Filtering row & Search */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 border-b border-slate-100 pb-6" id="blog-filters">
            {/* Search Box */}
            <div className="relative w-full md:max-w-sm">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search premium tutorials..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <User className="h-4 w-4" />
              </span>
            </div>

            {/* Tag Cloud */}
            <div className="flex flex-wrap gap-1.5 justify-center md:justify-end" id="tag-cloud">
              <button
                onClick={() => setSelectedTag(null)}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${
                  selectedTag === null
                    ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                All Tags
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${
                    selectedTag === tag
                      ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* ARTICLES GRID */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <p className="text-slate-500 text-sm">No articles found matching your filters. Try selecting a different category or tag.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="tutorials-cards-grid">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  id={`article-card-${article.id}`}
                  className="group bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-100 transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Card image container */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-100">
                      <img
                        src={article.featuredImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold text-slate-800 px-2.5 py-1 rounded-full shadow-sm">
                        {article.category}
                      </span>
                    </div>

                    {/* Card info body */}
                    <div className="p-5">
                      <div className="flex items-center space-x-3 mb-2.5 text-[10px] text-slate-400 font-bold font-mono uppercase tracking-widest">
                        <span>{article.publishedDate}</span>
                        <span>•</span>
                        <span>{article.readingTime}</span>
                      </div>

                      <h3
                        onClick={() => { onPostSelect(article.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        className="font-sans font-bold text-lg text-slate-800 group-hover:text-blue-600 transition-colors cursor-pointer tracking-tight leading-snug line-clamp-2"
                      >
                        {article.title}
                      </h3>

                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2.5 line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card bottom actions bar */}
                  <div className="px-5 py-4 border-t border-slate-50 bg-slate-50/20 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <img
                        src={article.author.avatar}
                        alt={article.author.name}
                        className="h-6 w-6 rounded-full object-cover border border-slate-100"
                      />
                      <span className="text-[11px] font-bold text-slate-600 leading-none">{article.author.name}</span>
                    </div>

                    <button
                      onClick={() => { onPostSelect(article.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1 transition-all cursor-pointer"
                    >
                      <span>Read Guide</span>
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                </article>
              ))}
            </div>
          )}

        </section>
      )}

    </div>
  );
}
