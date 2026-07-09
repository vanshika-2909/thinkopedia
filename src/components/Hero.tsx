import React from "react";
import { Sparkles, Compass, Play, Code, ArrowRight, ShieldCheck, Star } from "lucide-react";

interface HeroProps {
  onViewChange: (view: string) => void;
}

export default function Hero({ onViewChange }: HeroProps) {
  return (
    <section id="hero-section" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Dynamic background blur circles */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: HERO CODES AND CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline */}
            <div className="inline-flex items-center space-x-2 rounded-full border border-blue-200/50 bg-blue-50/50 px-3.5 py-1.5 text-xs font-semibold text-blue-600 animate-fadeIn">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Learn • Build • Innovate</span>
            </div>

            {/* Main Title */}
            <h1 className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight sm:leading-none">
              Master AI, Technology & <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 bg-clip-text text-transparent">
                Future Skills
              </span>{" "}
              with Thinkopedia
            </h1>

            {/* Subtitle */}
            <p className="mx-auto lg:mx-0 max-w-xl text-slate-500 text-sm sm:text-base leading-relaxed">
              Learn practical Artificial Intelligence, Machine Learning, Programming, Productivity, Automation, and emerging technologies through premium tutorials, tools, and curated resources.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-start-learning-btn"
                onClick={() => onViewChange("categories")}
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                id="hero-explore-tools-btn"
                onClick={() => onViewChange("ai-tools")}
                className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-sm rounded-xl shadow-sm hover:bg-slate-50 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Explore AI Tools</span>
              </button>
            </div>

            {/* Trust factors */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-6 text-slate-500 text-xs font-semibold">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" />
                <span>Expert-vetted curricula</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Star className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
                <span>AI tools verified daily</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: INTERACTIVE DESIGN ILLUSTRATION WITH FLOATING CARDS */}
          <div className="lg:col-span-5 relative w-full aspect-square max-w-[420px] mx-auto lg:max-w-none animate-fadeIn" id="hero-graphic-column">
            <div className="relative w-full h-full border border-slate-200/80 rounded-3xl bg-slate-50/40 p-4 shadow-xl overflow-hidden flex items-center justify-center">
              
              {/* Complex Vector Neural Elements */}
              <svg className="absolute inset-0 w-full h-full text-slate-200 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* Simulated network paths */}
                <line x1="10%" y1="20%" x2="50%" y2="50%" stroke="url(#line-grad)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="90%" y1="20%" x2="50%" y2="50%" stroke="url(#line-grad)" strokeWidth="1.5" />
                <line x1="30%" y1="80%" x2="50%" y2="50%" stroke="url(#line-grad)" strokeWidth="1.5" />
                <line x1="70%" y1="80%" x2="50%" y2="50%" stroke="url(#line-grad)" strokeWidth="1.5" strokeDasharray="6 2" />
                
                {/* Outer nodes */}
                <circle cx="10%" cy="20%" r="5" fill="#2563EB" opacity="0.8" />
                <circle cx="90%" cy="20%" r="5" fill="#7C3AED" opacity="0.8" />
                <circle cx="30%" cy="80%" r="5" fill="#06B6D4" opacity="0.8" />
                <circle cx="70%" cy="80%" r="5" fill="#10B981" opacity="0.8" />
              </svg>

              {/* FLOATING CARD 1: ACTIVE NEURAL CLASSIFIER */}
              <div className="absolute top-8 left-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl p-3.5 shadow-lg w-44 hover:-translate-y-1 transition-transform animate-bounce [animation-duration:6s]">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase">Neural Network</span>
                </div>
                <h4 className="text-xs font-bold text-slate-800">Weights Optimized</h4>
                <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" style={{ width: "82%" }} />
                </div>
                <span className="text-[9px] text-slate-400 font-mono mt-1.5 block text-right">Loss: 0.0024</span>
              </div>

              {/* FLOATING CARD 2: REVENUE METRICS / AD ANALYTICS */}
              <div className="absolute bottom-8 right-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl p-4 shadow-lg w-48 hover:-translate-y-1 transition-transform animate-bounce [animation-duration:8s]">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fine-Tuning cost</span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">-78%</span>
                </div>
                <h4 className="text-sm font-bold text-slate-800">LoRA Adaptive</h4>
                <div className="flex items-end space-x-1 h-8 mt-2">
                  <div className="w-full bg-slate-100 h-1/3 rounded-sm" />
                  <div className="w-full bg-slate-200 h-1/2 rounded-sm" />
                  <div className="w-full bg-blue-500 h-4/5 rounded-sm" />
                  <div className="w-full bg-cyan-400 h-full rounded-sm" />
                </div>
              </div>

              {/* CENTER CONSOLE: CODE RUNNER WINDOW */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl w-64 text-left z-10 select-none">
                <div className="flex items-center space-x-1.5 border-b border-slate-800 pb-2 mb-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] text-slate-500 font-mono pl-2">think_tutor.py</span>
                </div>
                <pre className="font-mono text-[11px] text-slate-300 space-y-1 leading-snug">
                  <div><span className="text-pink-400">import</span> tensorflow <span className="text-pink-400">as</span> tf</div>
                  <div><span className="text-pink-400">from</span> transformers <span className="text-pink-400">import</span> pipeline</div>
                  <div className="text-slate-500"># Fetch study assistance models</div>
                  <div>model = pipeline(<span className="text-emerald-300">"text-generation"</span>)</div>
                  <div>result = model(<span className="text-emerald-300">"Learn to build..."</span>)</div>
                  <div className="text-blue-400">print(<span className="text-slate-300">result[</span><span className="text-amber-400">0</span><span className="text-slate-300">]</span>)</div>
                </pre>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
