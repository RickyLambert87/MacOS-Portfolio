import { useState } from "react";
import { blogPosts } from "#constants";
import { ArrowUpRight, Lock, Search } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const MobileSafariApp = ({ onGoHome }) => {
  const [query, setQuery] = useState("");

  const filteredPosts = blogPosts.filter(({ title, date, summary, stage }) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return [title, date, summary, stage]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(term));
  });

  return (
    <IOSAppSheet title="My Journey" onBack={onGoHome} onGoHome={onGoHome}>
      <div className="min-h-full flex flex-col justify-between">
        <div className="p-4 space-y-4">
          <div className="px-1 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#007AFF]">
              Developer Timeline &middot; 2023 &ndash; Present
            </p>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              My Journey
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed">
              From my first HTML page to shipping full-stack Next.js 15, AI, and
              Web3 web apps.
            </p>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 text-center text-sm text-gray-500 border border-gray-200/70">
              No milestones match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map(
                ({ id, image, title, summary, date, stage, link, cta }) => (
                  <article
                    key={id}
                    className="rounded-2xl bg-white overflow-hidden shadow-sm border border-gray-200/80"
                  >
                    <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {stage && (
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#007AFF] text-[11px] font-semibold">
                            {stage}
                          </span>
                        )}
                        <span className="text-xs font-medium text-gray-500">
                          {date}
                        </span>
                      </div>
                      <h3 className="text-[16px] font-bold text-gray-900 leading-snug">
                        {title}
                      </h3>
                      {summary && (
                        <p className="text-[13.5px] text-gray-600 leading-relaxed">
                          {summary}
                        </p>
                      )}
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center gap-1 text-sm font-semibold text-[#007AFF] active:opacity-60"
                      >
                        {cta || "Check it out"}
                        <ArrowUpRight className="size-4" />
                      </a>
                    </div>
                  </article>
                )
              )}
            </div>
          )}
        </div>

        {/* Sticky iOS Safari-style bottom address/search bar */}
        <div className="sticky bottom-0 p-3 bg-[#f2f2f7]/90 backdrop-blur-xl border-t border-gray-200/80">
          <label className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-2xl px-3.5 min-h-[44px] shadow-sm">
            {query ? (
              <Search className="size-4 text-gray-400 shrink-0" />
            ) : (
              <Lock className="size-3.5 text-gray-500 shrink-0" />
            )}
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search milestones & builds…"
              aria-label="Search developer journey"
              className="flex-1 text-sm text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
            />
          </label>
        </div>
      </div>
    </IOSAppSheet>
  );
};

export default MobileSafariApp;
