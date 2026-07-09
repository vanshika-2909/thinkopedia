import React, { useState } from "react";
import { 
  Search, Star, CheckCircle2, AlertTriangle, ExternalLink, 
  HelpCircle, Sparkles, SlidersHorizontal, ArrowRight, X, ChevronDown 
} from "lucide-react";
import { AI_TOOLS, AITool } from "../types";

export default function AIToolsDirectory() {
  const [tools, setTools] = useState<AITool[]>(AI_TOOLS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedPricing, setSelectedPricing] = useState<string>("All");
  const [activeDetailTool, setActiveDetailTool] = useState<AITool | null>(null);

  // Filter Categories list
  const categories = ["All", "Writing", "Coding", "Design", "Productivity", "Video", "Marketing"];
  // Filter Pricing list
  const pricingTiers = ["All", "Free", "Paid", "Freemium"];

  // Filtered list
  const filteredTools = tools.filter((tool) => {
    const matchesSearch = searchQuery
      ? tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;
    
    const matchesCategory = selectedCategory === "All" ? true : tool.category === selectedCategory;
    const matchesPricing = selectedPricing === "All" ? true : tool.pricing === selectedPricing;

    return matchesSearch && matchesCategory && matchesPricing;
  });

  return (
    <section id="ai-tools-directory" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* SECTION HEADER */}
      <div className="mb-10 text-center sm:text-left">
        <h2 className="font-sans font-bold text-3xl text-slate-900 tracking-tight">
          AI Tools Directory
        </h2>
        <p className="text-slate-500 text-sm sm:text-base mt-2">
          Discover, evaluate, and integrate state-of-the-art AI systems to streamline your developer, creator, and productivity workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* SIDEBAR FILTERS (DESKTOP) */}
        <div className="hidden lg:block bg-white border border-slate-200/80 rounded-2xl p-5 space-y-6 shadow-sm">
          
          {/* Categories select list */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3.5 flex items-center space-x-2">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Category Filters</span>
            </h3>
            <div className="space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? "text-blue-600 bg-blue-50/70"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing tier checkboxes */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3.5">
              Pricing Model
            </h3>
            <div className="space-y-1.5">
              {pricingTiers.map((tier) => (
                <button
                  key={tier}
                  onClick={() => setSelectedPricing(tier)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedPricing === tier
                      ? "text-blue-600 bg-blue-50/70"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* MAIN RESULTS CONTAINER */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* SEARCH BAR & MOBILE FILTERS ROW */}
          <div className="flex flex-col sm:flex-row gap-3 items-center" id="tools-search-row">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <input
                id="tools-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AI tools (e.g. v0, Claude, Midjourney)..."
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <Search className="h-4 w-4" />
              </span>
            </div>

            {/* Mobile Category Filters (Dropdown) */}
            <div className="flex w-full sm:w-auto gap-2 lg:hidden">
              <select
                id="mobile-category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex-1 px-3 py-2.5 border border-slate-200 bg-white rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
              >
                {categories.map(c => (
                  <option key={c} value={c}>Cat: {c}</option>
                ))}
              </select>

              <select
                id="mobile-pricing-select"
                value={selectedPricing}
                onChange={(e) => setSelectedPricing(e.target.value)}
                className="flex-1 px-3 py-2.5 border border-slate-200 bg-white rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
              >
                {pricingTiers.map(p => (
                  <option key={p} value={p}>Price: {p}</option>
                ))}
              </select>
            </div>
          </div>

          {/* TOOLS GRID */}
          {filteredTools.length === 0 ? (
            <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <p className="text-slate-500 text-sm">No AI Tools found matching your filters. Try selecting other models.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="tools-cards-grid">
              {filteredTools.map((tool) => (
                <div
                  key={tool.id}
                  id={`tool-card-${tool.id}`}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: logo, name, pricing, rating */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-11 w-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-xl shadow-inner">
                          {tool.logo}
                        </div>
                        <div>
                          <h3 className="font-sans font-bold text-sm text-slate-800 tracking-tight">{tool.name}</h3>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">{tool.category}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          tool.pricing === "Free"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : tool.pricing === "Freemium"
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : "bg-amber-50 text-amber-600 border border-amber-100"
                        }`}>
                          {tool.pricing}
                        </span>
                        <div className="flex items-center space-x-1 mt-1 justify-end text-xs text-amber-500 font-bold">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span>{tool.rating}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-4">
                      {tool.description}
                    </p>

                    {/* Features tags preview */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {tool.features.slice(0, 3).map((feat, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-medium text-slate-500 bg-slate-100/80 px-2 py-0.5 rounded-md"
                        >
                          ✓ {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions bar */}
                  <div className="pt-3 border-t border-slate-50 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setActiveDetailTool(tool)}
                      className="text-xs font-bold text-slate-700 hover:text-blue-600 hover:bg-slate-50 border border-slate-200 bg-white px-3 py-2 rounded-xl transition-all cursor-pointer"
                    >
                      Read Detailed Review
                    </button>
                    
                    <a
                      href={tool.ctaUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-xl flex items-center space-x-1 shadow-md transition-all cursor-pointer"
                    >
                      <span>Visit Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* DETAIL MODAL DETAILED REVIEW (SLIDE-OVER OR DIALOG OVERLAY) */}
      {activeDetailTool && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn" id="tool-detail-modal">
          <div className="bg-white rounded-3xl border border-slate-200/80 w-full max-w-4xl max-h-[85vh] overflow-y-auto shadow-2xl relative">
            
            {/* Close button */}
            <button
              onClick={() => setActiveDetailTool(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-all z-10"
              id="close-tool-modal-btn"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Banner image */}
            <div className="h-44 sm:h-52 w-full overflow-hidden relative border-b border-slate-100">
              <img
                src={activeDetailTool.banner}
                alt={activeDetailTool.name}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 -mt-16 relative">
              
              {/* Logo block */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 bg-white rounded-2xl border border-slate-200 shadow-xl flex items-center justify-center text-4xl shrink-0">
                    {activeDetailTool.logo}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-2xl text-slate-900 tracking-tight">{activeDetailTool.name}</h3>
                    <p className="text-xs text-blue-600 font-semibold uppercase mt-0.5">{activeDetailTool.category} Engine</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-right">
                  <div className="flex items-center space-x-1 text-sm text-amber-500 font-bold bg-amber-50 border border-amber-200/40 px-3 py-1 rounded-full">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span>{activeDetailTool.rating} / 5</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                {activeDetailTool.description}
              </p>

              {/* Grid block: Features, pricing, alternatives */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                
                {/* Left pane: Features & Use Cases */}
                <div className="space-y-5">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {activeDetailTool.features.map((f, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Primary Use Cases</h4>
                    <ul className="space-y-2">
                      {activeDetailTool.useCases.map((uc, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700">
                          <Sparkles className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right pane: Pros, Cons & Pricing */}
                <div className="space-y-5 bg-slate-50 p-5 rounded-2xl border border-slate-100/90">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Pricing Details</h4>
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">{activeDetailTool.pricing}</span>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2.5">{activeDetailTool.priceDetail}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                    <div>
                      <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2 flex items-center space-x-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Pros</span>
                      </h4>
                      <ul className="space-y-1">
                        {activeDetailTool.pros.map((p, idx) => (
                          <li key={idx} className="text-[11px] text-slate-600">• {p}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2 flex items-center space-x-1">
                        <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
                        <span>Cons</span>
                      </h4>
                      <ul className="space-y-1">
                        {activeDetailTool.cons.map((c, idx) => (
                          <li key={idx} className="text-[11px] text-slate-600">• {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

              </div>

              {/* Alternatives & FAQs */}
              <div className="border-t border-slate-100 pt-6 space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Recommended Alternatives</h4>
                  <div className="flex flex-wrap gap-2 animate-fadeIn">
                    {activeDetailTool.alternatives.map((alt, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200"
                      >
                        {alt}
                      </span>
                    ))}
                  </div>
                </div>

                {activeDetailTool.faqs && activeDetailTool.faqs.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3.5 flex items-center space-x-1.5">
                      <HelpCircle className="h-4 w-4" />
                      <span>Tool FAQs</span>
                    </h4>
                    <div className="space-y-3">
                      {activeDetailTool.faqs.map((faq, idx) => (
                        <div key={idx} className="p-3 border border-slate-100 bg-white rounded-xl">
                          <p className="text-xs sm:text-sm font-bold text-slate-800">Q: {faq.question}</p>
                          <p className="text-xs text-slate-500 mt-1 pl-4 border-l border-slate-200 leading-relaxed">A: {faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom CTAs */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setActiveDetailTool(null)}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 bg-white rounded-xl transition-all cursor-pointer"
                >
                  Close Review
                </button>

                <a
                  href={activeDetailTool.ctaUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 shadow-lg shadow-blue-500/10 transition-all cursor-pointer"
                >
                  <span>Access {activeDetailTool.name}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
