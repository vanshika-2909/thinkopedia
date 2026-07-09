import React, { useState } from "react";
import { Search, Mail, ArrowRight, Menu, X, Sparkles, BookOpen } from "lucide-react";

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onSearchOpen: () => void;
  onNewsletterOpen: () => void;
}

export default function Navigation({
  currentView,
  onViewChange,
  onSearchOpen,
  onNewsletterOpen,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "blog", label: "Blog" },
    { id: "ai-tools", label: "AI Tools" },
    { id: "resources", label: "Resources" },
    { id: "categories", label: "Categories" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* LOGO */}
        <div 
          className="flex cursor-pointer items-center space-x-2"
          onClick={() => { onViewChange("home"); setMobileMenuOpen(false); }}
          id="nav-logo-container"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-violet-500 text-white shadow-md shadow-blue-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold text-lg tracking-tight text-slate-900">
              Thinkopedia
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-blue-600 font-semibold leading-none">
              Learn • Build
            </span>
          </div>
        </div>

        {/* DESKTOP NAV ITEMS */}
        <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
          {navItems.map((item) => {
            const isActive = currentView === item.id || (item.id === "blog" && currentView.startsWith("blog-post-"));
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => onViewChange(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                  isActive
                    ? "text-blue-600 bg-blue-50/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-1/2 -translate-x-1/2 bg-blue-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* RIGHT SIDE ACTIONS */}
        <div className="hidden lg:flex items-center space-x-3" id="nav-actions-desktop">
          {/* Instant Search Button */}
          <button
            id="nav-search-trigger"
            onClick={onSearchOpen}
            className="flex items-center space-x-2 rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all text-xs"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search guides, AI tools...</span>
            <kbd className="pointer-events-none hidden sm:inline-block rounded border border-slate-200 bg-white px-1.5 font-mono text-[10px] text-slate-400">
              ⌘K
            </kbd>
          </button>

          {/* Newsletter Button */}
          <button
            id="nav-newsletter-trigger"
            onClick={onNewsletterOpen}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-all relative"
            title="Join 100K+ Newsletter"
          >
            <Mail className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </button>

          {/* Get Started / Study Assistant CTA */}
          <button
            id="nav-cta-trigger"
            onClick={() => onViewChange("ai-tutor")}
            className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/15 hover:shadow-xl transition-all cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>AI Study Tutor</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* MOBILE MENU TRIGGER */}
        <div className="flex items-center space-x-2 md:hidden">
          <button
            onClick={onSearchOpen}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-all"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* MOBILE NAV OVERLAY */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 animate-fadeIn shadow-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-link-${item.id}`}
              onClick={() => {
                onViewChange(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                currentView === item.id
                  ? "text-blue-600 bg-blue-50"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col space-y-2">
            <button
              onClick={() => { onNewsletterOpen(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-all"
            >
              <Mail className="h-4 w-4" />
              <span>Subscribe to Newsletter</span>
            </button>
            <button
              onClick={() => { onViewChange("ai-tutor"); setMobileMenuOpen(false); }}
              className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-all"
            >
              <Sparkles className="h-4 w-4" />
              <span>Launch AI Study Tutor</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
