import { useState } from "react";
import { blogPosts } from "#constants";
import { ExternalLink, Lock, Search } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const MobileSafariApp = ({ onGoHome }) => {
  const [query, setQuery] = useState("");

  const filteredPosts = blogPosts.filter(({ title, date }) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      title.toLowerCase().includes(term) || date.toLowerCase().includes(term)
    );
  });

  return (
    <IOSAppSheet title="Articles" onBack={onGoHome} onGoHome={onGoHome}>
      <div className="min-h-full flex flex-col justify-between">
        <div className="p-4 space-y-4">
          <div className="px-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-pink-600">
              Safari Reader
            </p>
            <h2 className="text-2xl font-bold text-gray-900 mt-0.5">
              My Journey
            </h2>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 text-center text-sm text-gray-500 border border-gray-200/70">
              No articles match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map(({ id, image, title, date, link }) => (
                <article
                  key={id}
                  className="rounded-2xl bg-white overflow-hidden shadow-sm border border-gray-200/70"
                >
                  <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
                    <img
                      src={image}
                      alt={title}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-2.5">
                    <p className="text-xs font-medium text-gray-500">{date}</p>
                    <h3 className="text-[16px] font-semibold text-gray-900 leading-snug">
                      {title}
                    </h3>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#007AFF] active:opacity-60"
                    >
                      Check it out
                      <ExternalLink className="size-4" />
                    </a>
                  </div>
                </article>
              ))}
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
              placeholder="ricky-dev.co.uk — search articles"
              aria-label="Search articles"
              className="flex-1 text-sm text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
            />
          </label>
        </div>
      </div>
    </IOSAppSheet>
  );
};

export default MobileSafariApp;
