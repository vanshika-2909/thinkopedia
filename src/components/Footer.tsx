import React from "react";
import { Sparkles, Github, Twitter, Linkedin, Youtube, ArrowUp } from "lucide-react";

interface FooterProps {
  onViewChange: (view: string) => void;
}

export default function Footer({ onViewChange }: FooterProps) {
  
  const categoriesList = [
    { name: "Artificial Intelligence", id: "categories" },
    { name: "Machine Learning", id: "categories" },
    { name: "Python Programming", id: "categories" },
    { name: "Web Development", id: "categories" },
    { name: "AI Tools Directory", id: "ai-tools" },
  ];

  const resourcesList = [
    { name: "Master Prompt Library", id: "resources" },
    { name: "React 19 Cheat Sheet", id: "resources" },
    { name: "Python scraping PDF", id: "resources" },
    { name: "Technical Interview Kit", id: "resources" },
  ];

  const companyList = [
    { name: "About Thinkopedia", id: "about" },
    { name: "Contact & Support", id: "contact" },
    { name: "AI Study Tutor", id: "ai-tutor" },
    { name: "Admin Gateway", id: "admin" },
  ];

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800" id="premium-footer">
      
      {/* MAIN FOOTER CONTAINER */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 border-b border-slate-800 pb-12">
          
          {/* Column 1: Brand & newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              className="flex items-center space-x-2 cursor-pointer text-white"
              onClick={() => { onViewChange("home"); handleScrollTop(); }}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-violet-500 text-white">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-base tracking-tight">
                  Thinkopedia
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-blue-400 leading-none">
                  Learn • Build • Innovate
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Thinkopedia is an AI-powered, expert-led technology education platform designed to make cutting-edge concepts accessible, practical, and useful for everyone.
            </p>

            {/* Social media icons */}
            <div className="flex items-center space-x-3 pt-2" id="footer-socials">
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-xl transition-all text-slate-400">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-700 hover:text-white rounded-xl transition-all text-slate-400">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-950 hover:text-white rounded-xl transition-all text-slate-400">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-red-600 hover:text-white rounded-xl transition-all text-slate-400">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Knowledge Categories */}
          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-200 mb-4">
              Categories
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {categoriesList.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => { onViewChange(item.id); handleScrollTop(); }}
                    className="hover:text-blue-400 hover:underline transition-all cursor-pointer text-left"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources downloads */}
          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-200 mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {resourcesList.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => { onViewChange(item.id); handleScrollTop(); }}
                    className="hover:text-blue-400 hover:underline transition-all cursor-pointer text-left"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company / About */}
          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-200 mb-4">
              Platform
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {companyList.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => { onViewChange(item.id); handleScrollTop(); }}
                    className="hover:text-blue-400 hover:underline transition-all cursor-pointer text-left"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM LEGAL AND COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          <p>© {new Date().getFullYear()} Thinkopedia Inc. All rights reserved. Made by premium web architects.</p>

          <div className="flex flex-wrap gap-4 text-slate-500 font-medium">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Disclaimer</a>
            <button
              onClick={handleScrollTop}
              className="flex items-center space-x-1 hover:text-white text-slate-400 bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>

        {/* REGULATORY DISCLAIMER (SECURE AD-SENSE & EDITORIAL INTEGRATIONS) */}
        <p className="mt-6 border-t border-slate-800/60 pt-6 text-[10px] text-slate-600 leading-relaxed text-center sm:text-left">
          *Disclaimer: Thinkopedia provides technological analyses, system tutorials, and automation guides for educational purposes only. Any references to commercial AI software tools or trademarks are the property of their respective owners. Ad placements on this site adhere to fair-use policies and support open education.
        </p>

      </div>
    </footer>
  );
}
