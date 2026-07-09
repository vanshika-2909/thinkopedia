import React, { useState } from "react";
import { 
  Download, Search, Star, Sparkles, FileText, CheckSquare, 
  Code, RefreshCw, Check, ArrowRight, HelpCircle 
} from "lucide-react";
import { RESOURCES, Resource } from "../types";

export default function ResourcesLibrary() {
  const [resources, setResources] = useState<Resource[]>(RESOURCES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");

  // Track download simulation states
  const [downloadingStates, setDownloadingStates] = useState<Record<string, "idle" | "downloading" | "completed">>({});

  const resourceTypes = ["All", "Prompt Library", "Cheat Sheet", "Checklist", "PDF Guide", "Template", "Interview Prep"];

  const filteredResources = resources.filter((res) => {
    const matchesSearch = searchQuery
      ? res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesType = selectedType === "All" ? true : res.type === selectedType;

    return matchesSearch && matchesType;
  });

  // Start download simulation
  const startDownloadSimulation = (id: string) => {
    if (downloadingStates[id] === "downloading" || downloadingStates[id] === "completed") return;

    setDownloadingStates((prev) => ({ ...prev, [id]: "downloading" }));

    // Simulate progress
    setTimeout(() => {
      setDownloadingStates((prev) => ({ ...prev, [id]: "completed" }));
      
      // Update download count on the seed list
      setResources((prevList) =>
        prevList.map((r) => {
          if (r.id === id) {
            return {
              ...r,
              downloadsCount: r.downloadsCount + 1,
            };
          }
          return r;
        })
      );

      // Reset to idle after 5 seconds
      setTimeout(() => {
        setDownloadingStates((prev) => ({ ...prev, [id]: "idle" }));
      }, 5000);

    }, 2500);
  };

  // Get matching icon based on icon name
  const renderResourceIcon = (name: string) => {
    switch (name) {
      case "Sparkles":
        return <Sparkles className="h-5 w-5 text-violet-500" />;
      case "FileText":
        return <FileText className="h-5 w-5 text-blue-500" />;
      case "CheckSquare":
        return <CheckSquare className="h-5 w-5 text-emerald-500" />;
      case "Code":
        return <Code className="h-5 w-5 text-cyan-500" />;
      default:
        return <FileText className="h-5 w-5 text-slate-500" />;
    }
  };

  return (
    <section id="resources-library" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* SECTION HEADER */}
      <div className="mb-10 text-center sm:text-left">
        <h2 className="font-sans font-bold text-3xl text-slate-900 tracking-tight">
          Free Resources Library
        </h2>
        <p className="text-slate-500 text-sm sm:text-base mt-2">
          Gain immediate access to premium cheatsheets, system prompt directories, templates, and practical code checklists curated by the Thinkopedia research team.
        </p>
      </div>

      {/* SEARCH AND FILTERS BUTTON GROUP */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 border-b border-slate-100 pb-6" id="resources-filters">
        {/* Search */}
        <div className="relative w-full md:max-w-sm">
          <input
            id="resources-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompt kits, cheatsheets..."
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <Search className="h-4 w-4" />
          </span>
        </div>

        {/* Types Tag cloud */}
        <div className="flex flex-wrap gap-1.5 justify-center md:justify-end" id="resource-types-cloud">
          {resourceTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${
                selectedType === type
                  ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* DOWNLOADS GRID */}
      {filteredResources.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <p className="text-slate-500 text-sm">No downloadable files found matching your parameters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6" id="resources-cards-grid">
          {filteredResources.map((res) => {
            const dlState = downloadingStates[res.id] || "idle";

            return (
              <div
                key={res.id}
                id={`resource-card-${res.id}`}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Badge & Rating row */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50/80 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {res.type}
                    </span>

                    <div className="flex items-center space-x-1 text-xs text-amber-500 font-bold">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span>{res.rating}</span>
                    </div>
                  </div>

                  {/* Icon & Details */}
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="h-12 w-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner shrink-0">
                      {renderResourceIcon(res.iconName)}
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-base text-slate-900 leading-snug tracking-tight">
                        {res.title}
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
                        {res.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom stats and action download button */}
                <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400 font-medium">
                    <span>Size: {res.downloadSize}</span>
                    <span className="mx-2">•</span>
                    <span>{(res.downloadsCount).toLocaleString()} DLs</span>
                  </div>

                  {/* Interactive Download Action */}
                  <button
                    onClick={() => startDownloadSimulation(res.id)}
                    disabled={dlState === "downloading"}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-md cursor-pointer ${
                      dlState === "downloading"
                        ? "bg-slate-100 text-slate-400 border border-slate-200"
                        : dlState === "completed"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-900 hover:bg-slate-800 text-white"
                    }`}
                  >
                    {dlState === "downloading" ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-600" />
                        <span>Compiling ZIP...</span>
                      </>
                    ) : dlState === "completed" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Downloaded!</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Download Free</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* NEWSLETTER CTA INTEGRATION */}
      <div className="mt-12 p-8 rounded-3xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-violet-600 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
        <div>
          <h3 className="font-sans font-bold text-xl sm:text-2xl leading-tight">Unlock Premium Dev Checklists Weekly</h3>
          <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
            Every Sunday we dispatch our elite compiled cheat sheets, keyboard configurations, and AI tooling workflows to over 100,000 developers. Join them!
          </p>
        </div>
        <form 
          onSubmit={(e) => { e.preventDefault(); alert("Welcome to the Thinkopedia Dev List!"); }}
          className="flex w-full md:w-auto space-x-2 shrink-0"
        >
          <input
            type="email"
            required
            placeholder="Your developer email"
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm text-slate-800 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full md:w-56"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
          >
            Get Updates
          </button>
        </form>
      </div>

    </section>
  );
}
