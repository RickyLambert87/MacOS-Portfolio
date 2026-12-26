import { useState } from "react";
import JourneySlideshow from "#components/JourneySlideshow";
import { blogPosts } from "#constants";
import { Lock, Search } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const MobileSafariApp = ({ onGoHome }) => {
  const [query, setQuery] = useState("");

  const filteredPosts = blogPosts.filter(
    ({ title, shortTitle, date, summary, stage, tech }) => {
      const term = query.trim().toLowerCase();
      if (!term) return true;
      return [title, shortTitle, date, summary, stage, ...(tech || [])]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(term));
    }
  );

  return (
    <IOSAppSheet title="My Journey" onBack={onGoHome} onGoHome={onGoHome}>
      <div className="min-h-full flex flex-col justify-between">
        <div className="p-4 pb-5">
          <JourneySlideshow slides={filteredPosts} query={query} compact />
        </div>

        {/* Sticky iOS Safari-style bottom filter bar */}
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
              placeholder="Filter slides by project, tech, or year…"
              aria-label="Filter developer journey slides"
              className="flex-1 text-sm text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
            />
          </label>
        </div>
      </div>
    </IOSAppSheet>
  );
};

export default MobileSafariApp;
