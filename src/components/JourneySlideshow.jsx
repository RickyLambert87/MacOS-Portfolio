import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

const JourneySlideshow = ({ slides, compact = false, query = "" }) => {
  const [index, setIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const touchStartX = useRef(null);

  const safeIndex = slides.length > 0 ? Math.min(index, slides.length - 1) : 0;
  const current = slides[safeIndex];

  const goPrev = () => {
    if (slides.length <= 1) return;
    setHasInteracted(true);
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goNext = () => {
    if (slides.length <= 1) return;
    setHasInteracted(true);
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const jumpTo = (targetIdx) => {
    setHasInteracted(true);
    setIndex(targetIdx);
  };

  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying, slides.length]);

  useEffect(() => {
    const handleKey = (event) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (event.key === "ArrowRight") {
        setHasInteracted(true);
        setIndex((prev) => (slides.length ? (prev + 1) % slides.length : 0));
      } else if (event.key === "ArrowLeft") {
        setHasInteracted(true);
        setIndex((prev) =>
          slides.length ? (prev === 0 ? slides.length - 1 : prev - 1) : 0
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [slides.length]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  if (!current) {
    return (
      <div className="rounded-2xl bg-white border border-gray-200 p-8 text-center text-sm text-gray-500">
        No builds in your journey match &ldquo;{query}&rdquo;.
      </div>
    );
  }

  const progressPct = ((safeIndex + 1) / slides.length) * 100;

  return (
    <div className={compact ? "space-y-3.5" : "space-y-4"}>
      {/* Header row */}
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007AFF]">
            Complete Coding Journey &middot; 2023 &ndash; Present
          </p>
          <h2
            className={`${
              compact ? "text-xl" : "text-2xl"
            } font-bold text-gray-900 tracking-tight mt-0.5`}
          >
            Every Project I&apos;ve Built
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-gray-900 text-white text-[11px] font-semibold tabular-nums">
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          {slides.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setHasInteracted(true);
                setIsPlaying((prev) => !prev);
              }}
              aria-label={isPlaying ? "Pause slideshow" : "Auto-play slideshow"}
              className="min-h-[30px] px-2.5 py-1 rounded-full border border-gray-200 bg-white hover:bg-gray-100 text-xs font-semibold text-gray-700 inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="size-3" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="size-3" />
                  Play
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Slideshow Card */}
      <div
        className="rounded-2xl bg-white border border-gray-200/90 shadow-sm overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Visual Stage */}
        <div className="relative aspect-[16/10] bg-[#0b1120] overflow-hidden select-none">
          <img
            key={current.id}
            src={current.image}
            alt={current.title}
            className="size-full object-cover object-top journey-slide-enter"
          />

          {/* Subtle gradient scrims for crisp overlay badges & arrows */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/55 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"
          />

          {/* Top-left Year + Stage Pill */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white">
              {current.date}
            </span>
            {current.stage && (
              <span className="px-2.5 py-1 rounded-full bg-[#007AFF]/90 backdrop-blur-md text-[11px] font-semibold text-white">
                {current.stage}
              </span>
            )}
          </div>

          {/* Left / Right Clickable Arrows */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project slide"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 size-10 sm:size-11 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 backdrop-blur-md border border-white/25 text-white flex items-center justify-center shadow-lg cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <ChevronLeft className="size-5" />
              </button>

              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {!hasInteracted && safeIndex === 0 && (
                  <button
                    type="button"
                    onClick={goNext}
                    className="journey-nudge px-3 py-1.5 rounded-full bg-[#007AFF] hover:bg-[#006be0] text-white text-xs font-bold shadow-lg border border-white/25 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Click me</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project slide"
                  className="size-10 sm:size-11 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 backdrop-blur-md border border-white/25 text-white flex items-center justify-center shadow-lg cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </>
          )}

          {/* Bottom Progress Bar */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
            <div
              className="h-full bg-[#38bdf8] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Short Description & Actions */}
        <div
          key={`body-${current.id}`}
          className={`${compact ? "p-4" : "p-5"} space-y-3 journey-slide-enter`}
        >
          <div className="space-y-1.5">
            <h3
              className={`${
                compact ? "text-[17px]" : "text-lg"
              } font-bold text-gray-900 leading-snug`}
            >
              {current.title}
            </h3>
            <p className="text-[13.5px] text-gray-600 leading-relaxed">
              {current.summary}
            </p>
          </div>

          {current.tech?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {current.tech.map((item) => (
                <span
                  key={item}
                  className="px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200/80 text-[11px] font-medium text-gray-700"
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {current.link && (
                <a
                  href={current.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3.5 py-2 rounded-xl bg-[#007AFF] hover:bg-[#006be0] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <span>{current.cta || "View Live"}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
              {current.repo && current.repo !== current.link && (
                <a
                  href={current.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3.5 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  className="min-h-[36px] px-2.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-100 text-xs font-semibold text-gray-700 inline-flex items-center gap-0.5 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="size-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="min-h-[36px] px-2.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-xs font-semibold text-white inline-flex items-center gap-0.5 cursor-pointer transition-colors"
                >
                  Next
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Clickable Chapter Timeline Strip */}
      {slides.length > 1 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-0.5">
            <p className="text-[11px] font-semibold text-gray-500">
              Jump to any milestone
            </p>
            <p className="text-[11px] text-gray-400">
              {compact ? "Swipe or tap arrows" : "Use ← → keys or click"}
            </p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1.5">
            {slides.map((slide, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-current={active ? "true" : undefined}
                  className={`shrink-0 w-28 rounded-xl border p-1.5 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#007AFF] bg-blue-50/70 shadow-xs ring-1 ring-[#007AFF]/30"
                      : "border-gray-200 bg-white hover:border-gray-300 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="aspect-[16/10] rounded-lg overflow-hidden bg-gray-100 mb-1">
                    <img
                      src={slide.image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover object-top"
                    />
                  </div>
                  <p className="text-[10px] font-semibold text-gray-500 truncate">
                    {String(idx + 1).padStart(2, "0")} &middot; {slide.date}
                  </p>
                  <p
                    className={`text-[11px] font-semibold truncate ${
                      active ? "text-[#007AFF]" : "text-gray-800"
                    }`}
                  >
                    {slide.shortTitle || slide.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default JourneySlideshow;
