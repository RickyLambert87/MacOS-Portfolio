import { useState } from "react";
import { WindowControls } from "#components";
import { blogPosts } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  MoveRight,
  PanelLeft,
  Plus,
  Search,
  Share,
  ShieldHalf,
} from "lucide-react";

const Safari = () => {
  const [query, setQuery] = useState("");

  const filteredPosts = blogPosts.filter(({ title, date }) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      title.toLowerCase().includes(term) || date.toLowerCase().includes(term)
    );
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
              placeholder="Search articles or github.com/RickyLambert87"
              aria-label="Filter articles"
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
      <div className="blog">
        <h2>My Journey</h2>
        {filteredPosts.length === 0 ? (
          <p className="text-sm text-gray-500">
            No articles match &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <div className="space-y-8">
            {filteredPosts.map(({ id, image, title, date, link }) => (
              <div key={id} className="blog-post">
                <div className="col-span-2">
                  <img src={image} alt={title} loading="lazy" />
                </div>
                <div className="content">
                  <p>{date}</p>
                  <h3>{title}</h3>
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    Check it out <MoveRight className="size-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const SafariWindow = WindowWrapper(Safari, "safari");

export default SafariWindow;
