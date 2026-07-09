import React, { useState } from "react";
import { 
  Brain, Cpu, BarChart, Code, Terminal, Globe, 
  Zap, Sparkles, FileText, ShieldAlert, Cloud, Rss, ArrowLeft, Search, ChevronRight
} from "lucide-react";
import { CATEGORIES, ARTICLES, Article } from "../types";

interface CategoriesViewProps {
  onPostSelect: (id: string) => void;
  articles?: Article[];
}

export default function CategoriesView({ onPostSelect, articles = ARTICLES }: CategoriesViewProps) {
  const [selectedCatName, setSelectedCatName] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Map category icon name to lucide-react icon component
  const getCatIcon = (iconName: string) => {
    switch (iconName) {
      case "Brain":
        return <Brain className="h-6 w-6 text-blue-600" />;
      case "Cpu":
        return <Cpu className="h-6 w-6 text-cyan-600" />;
      case "BarChart":
        return <BarChart className="h-6 w-6 text-indigo-600" />;
      case "Code":
        return <Code className="h-6 w-6 text-violet-600" />;
      case "Terminal":
        return <Terminal className="h-6 w-6 text-slate-700" />;
      case "Globe":
        return <Globe className="h-6 w-6 text-blue-500" />;
      case "Zap":
        return <Zap className="h-6 w-6 text-amber-500" />;
      case "Sparkles":
        return <Sparkles className="h-6 w-6 text-violet-500" />;
      case "FileText":
        return <FileText className="h-6 w-6 text-emerald-600" />;
      case "ShieldAlert":
        return <ShieldAlert className="h-6 w-6 text-rose-500" />;
      case "Cloud":
        return <Cloud className="h-6 w-6 text-sky-500" />;
      case "Rss":
        return <Rss className="h-6 w-6 text-orange-500" />;
      default:
        return <Code className="h-6 w-6 text-slate-500" />;
    }
  };

  // Find articles matching selected category
  const filteredArticles = articles.filter((art) => {

    if (!selectedCatName) return true;
    
    const matchesCategory = art.category.toLowerCase() === selectedCatName.toLowerCase();
    const matchesSearch = searchQuery
      ? art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesTag = selectedTag ? art.tags.includes(selectedTag) : true;

    return matchesCategory && matchesSearch && matchesTag;
  });

  // Unique tags inside the filtered category for tag filter
  const categoryTags = Array.from(new Set(filteredArticles.flatMap(a => a.tags)));

  // Selected Category info
  const categoryInfo = CATEGORIES.find(c => c.name.toLowerCase() === (selectedCatName || "").toLowerCase());

  // Handle pagination (2 items per page for visual mockup presentation)
  const itemsPerPage = 2;
  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage) || 1;
  const paginatedArticles = filteredArticles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="categories-view-section" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {!selectedCatName ? (
        /* VIEW 1: CATEGORY SELECTION DASHBOARD GRID */
        <div className="animate-fadeIn">
          {/* Header */}
          <div className="mb-10 text-center">
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Knowledge Categories
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500 text-sm sm:text-base">
              Dive deep into our structured learning databases. Choose a category to unlock articles, cheat sheets, and technical roadmaps.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="categories-grid-container">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                id={`category-card-${cat.id}`}
                onClick={() => { setSelectedCatName(cat.name); setCurrentPage(1); }}
                className="group cursor-pointer bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-12 w-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 shadow-inner group-hover:scale-110 transition-all">
                    {getCatIcon(cat.icon)}
                  </div>
                  <h3 className="font-sans font-bold text-base text-slate-800 group-hover:text-blue-600 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-slate-500 group-hover:text-blue-600 transition-colors">
                  <span>{cat.count} curated materials</span>
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* VIEW 2: CATEGORY LANDING PAGE LAYOUT */
        <div className="animate-fadeIn" id="category-landing-view">
          
          {/* BACK TO CATEGORIES OVERVIEW */}
          <button
            onClick={() => { setSelectedCatName(null); setSelectedTag(null); setSearchQuery(""); }}
            className="group mb-8 inline-flex items-center space-x-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-all cursor-pointer"
            id="back-to-categories-btn"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>All Categories</span>
          </button>

          {/* CATEGORY HERO BANNER */}
          <div className="mb-10 bg-gradient-to-tr from-slate-900 via-slate-800 to-blue-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden border border-slate-800">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-2">Thinkopedia Database</span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-white leading-tight">
                {selectedCatName}
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                {categoryInfo?.desc || `Mastering ${selectedCatName} through intensive guides, documentation analysis, and real-time sandbox challenges.`}
              </p>
            </div>
          </div>

          {/* FILTER / SEARCH SECTION */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-6 border-b border-slate-200/60" id="category-landing-filters">
            {/* Search within Category */}
            <div className="relative w-full md:max-w-xs">
              <input
                id="cat-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                placeholder={`Search inside ${selectedCatName}...`}
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <Search className="h-4 w-4" />
              </span>
            </div>

            {/* Tag filter for this category */}
            {categoryTags.length > 0 && (
              <div className="flex flex-wrap gap-1.5" id="category-tags-list">
                <button
                  onClick={() => { setSelectedTag(null); setCurrentPage(1); }}
                  className={`text-xs px-2.5 py-1.5 rounded-xl font-semibold border transition-all ${
                    selectedTag === null
                      ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  All Tags
                </button>
                {categoryTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => { setSelectedTag(tag); setCurrentPage(1); }}
                    className={`text-xs px-2.5 py-1.5 rounded-xl font-semibold border transition-all ${
                      selectedTag === tag
                        ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* FEATURED ARTICLES CARDS FOR THIS CATEGORY */}
          {paginatedArticles.length === 0 ? (
            <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <p className="text-slate-500 text-sm">No tutorials or guides found matching your parameters in this category.</p>
            </div>
          ) : (
            <div className="space-y-6 mb-8" id="category-articles-list">
              {paginatedArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white border border-slate-200/80 hover:border-blue-100 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all flex flex-col sm:flex-row items-start gap-6"
                >
                  {/* Article image shrinked */}
                  <div className="w-full sm:w-52 aspect-[16/10] sm:aspect-square overflow-hidden rounded-xl bg-slate-100 shrink-0 border border-slate-100 shadow-inner">
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Text details */}
                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-bold font-mono uppercase tracking-wider mb-2">
                        <span>{article.publishedDate}</span>
                        <span>•</span>
                        <span>{article.readingTime}</span>
                      </div>

                      <h3
                        onClick={() => onPostSelect(article.id)}
                        className="font-sans font-bold text-lg text-slate-800 hover:text-blue-600 transition-colors cursor-pointer tracking-tight"
                      >
                        {article.title}
                      </h3>

                      <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <img
                          src={article.author.avatar}
                          alt={article.author.name}
                          className="h-6 w-6 rounded-full object-cover border border-slate-100"
                        />
                        <span className="text-[11px] font-bold text-slate-600">{article.author.name}</span>
                      </div>

                      <button
                        onClick={() => onPostSelect(article.id)}
                        className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Start Reading</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PAGINATION SECTION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 pt-4 border-t border-slate-100" id="category-pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              
              <span className="text-xs font-bold text-slate-500">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          )}

        </div>
      )}

    </section>
  );
}
