import { useEffect, useState } from "react";
import dayjs from "dayjs";

const IOSStatusBar = ({ tone = "light", activeLabel = null }) => {
  const [now, setNow] = useState(() => dayjs());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(dayjs()), 15_000);
    return () => window.clearInterval(timer);
  }, []);

  const isLightText = tone === "light";
  const textClass = isLightText ? "text-white" : "text-gray-900";

  return (
    <header
      className={`w-full px-6 pb-2 flex items-center justify-between select-none shrink-0 ${textClass}`}
      style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      aria-label="iPhone status bar"
    >
      <time
        dateTime={now.toISOString()}
        className="text-[15px] font-semibold tracking-tight tabular-nums w-16"
      >
        {now.format("H:mm")}
      </time>

      <div
        aria-hidden="true"
        className="h-6 min-w-[92px] max-w-[140px] px-3 rounded-full bg-black/95 border border-white/10 flex items-center justify-center gap-1.5 shadow-sm"
      >
        <span className="size-1.5 rounded-full bg-emerald-400/90 shrink-0" />
        <span className="text-[10px] font-medium text-white/85 truncate">
          {activeLabel || "Ricky-Dev"}
        </span>
      </div>

      <div
        className="flex items-center justify-end gap-1.5 w-16"
        aria-hidden="true"
      >
        <svg
          className="w-4 h-3"
          viewBox="0 0 18 12"
          fill="currentColor"
          focusable="false"
        >
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="9" y="3" width="3" height="9" rx="0.8" />
          <rect x="13.5" y="0.5" width="3" height="11.5" rx="0.8" />
        </svg>

        <svg
          className="w-3.5 h-3"
          viewBox="0 0 16 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          focusable="false"
        >
          <path d="M1.5 4.2C5.2 0.8 10.8 0.8 14.5 4.2" />
          <path d="M4 6.8C6.3 4.7 9.7 4.7 12 6.8" />
          <circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none" />
        </svg>

        <div className="flex items-center">
          <div
            className={`w-[22px] h-[11px] rounded-[3px] border p-[1.5px] ${
              isLightText ? "border-white/70" : "border-gray-900/60"
            }`}
          >
            <div className="w-[82%] h-full rounded-[1.5px] bg-current" />
          </div>
          <div
            className={`w-[1.5px] h-1 rounded-r-sm ml-[1px] ${
              isLightText ? "bg-white/70" : "bg-gray-900/60"
            }`}
          />
        </div>
      </div>
    </header>
  );
};

export default IOSStatusBar;
