import { useState } from "react";
import { WindowControls } from "#components";
import JourneySlideshow from "#components/JourneySlideshow";
import { blogPosts } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import {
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
              placeholder="Filter journey by project, tech, or year…"
              aria-label="Filter developer journey slides"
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

      <div className="bg-[#f8fafc] p-6 max-h-[76vh] overflow-y-auto">
        <div className="max-w-3xl mx-auto">
          <JourneySlideshow slides={filteredPosts} query={query} />
        </div>
      </div>
    </>
  );
};

const SafariWindow = WindowWrapper(Safari, "safari");

export default SafariWindow;
