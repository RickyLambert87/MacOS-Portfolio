import { useState } from "react";
import { WindowControls } from "#components";
import { blogPosts } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  PanelLeft,
  Plus,
  Search,
  Share,
  ShieldHalf,
} from "lucide-react";

const Safari = () => {
  const [query, setQuery] = useState("");

  const filteredPosts = blogPosts.filter(({ title, date, summary, stage }) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return [title, date, summary, stage]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(term));
  });

  return (
    <>
      <div className="window-header">
        <WindowControls target="safari" />

        <PanelLeft className="ml-6 icon" />

        <div className="flex items-center gap-1 ml-3">
          <ChevronLeft className="icon" />
          <ChevronRight className="icon" />
        </div>
        <div
          className="flex-1 flex-center gap-3 mx-3"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <ShieldHalf className="icon" />
          <div className="search">
            <Search className="size-4 text-gray-400 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search milestones, tech, or year…"
              aria-label="Filter developer journey milestones"
              className="flex-1"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Share className="icon" />
          <Plus className="icon" />
          <Copy className="icon" />
        </div>
      </div>

      <div className="bg-[#f8fafc] p-7 max-h-[70vh] overflow-y-auto">
        <div className="max-w-3xl mx-auto space-y-6">
          <header className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600">
              Developer Timeline &middot; 2023 &ndash; Present
            </p>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              My Journey
            </h2>
            <p className="text-sm text-gray-600">
              How I went from my first HTML page to shipping full-stack Next.js
              15, AI, real-time, and Web3 web applications.
            </p>
          </header>

          {filteredPosts.length === 0 ? (
            <p className="rounded-xl bg-white border border-gray-200 p-6 text-sm text-gray-500 text-center">
              No milestones match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map(
                ({ id, image, title, summary, date, stage, link, cta }) => (
                  <article
                    key={id}
                    className="group rounded-2xl bg-white border border-gray-200/90 p-4 shadow-xs hover:shadow-md transition-shadow grid grid-cols-12 gap-5 items-center"
                  >
                    <div className="col-span-4 aspect-[16/10] rounded-xl overflow-hidden bg-gray-100 border border-gray-200/70">
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="size-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="col-span-8 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {stage && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold">
                            {stage}
                          </span>
                        )}
                        <span className="text-xs font-medium text-gray-500">
                          {date}
                        </span>
                      </div>
                      <h3 className="font-bold text-[15px] text-gray-900 leading-snug">
                        {title}
                      </h3>
                      {summary && (
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {summary}
                        </p>
                      )}
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline pt-0.5"
                      >
                        {cta || "Check it out"}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    </div>
                  </article>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const SafariWindow = WindowWrapper(Safari, "safari");

export default SafariWindow;
