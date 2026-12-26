import { ChevronLeft } from "lucide-react";
import IOSStatusBar from "./IOSStatusBar";

const IOSAppSheet = ({
  title,
  backLabel = "Home",
  onBack,
  onGoHome,
  rightAction = null,
  theme = "light",
  children,
}) => {
  const isDark = theme === "dark";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`fixed inset-0 z-40 flex flex-col ios-app-enter ${
        isDark ? "bg-[#0d1117] text-gray-100" : "bg-[#f2f2f7] text-gray-900"
      }`}
    >
      <div
        className={`shrink-0 border-b backdrop-blur-xl ${
          isDark
            ? "bg-[#0d1117]/90 border-white/10"
            : "bg-white/85 border-gray-200/80"
        }`}
      >
        <IOSStatusBar tone={isDark ? "light" : "dark"} activeLabel={title} />

        <div className="h-11 px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className={`min-h-[44px] px-2 inline-flex items-center gap-0.5 text-[16px] font-medium rounded-lg cursor-pointer transition-opacity active:opacity-60 focus-visible:outline-2 focus-visible:outline-blue-500 ${
              isDark ? "text-sky-400" : "text-[#007AFF]"
            }`}
          >
            <ChevronLeft className="size-5 -ml-1" />
            <span className="max-w-[96px] truncate">{backLabel}</span>
          </button>

          <h1 className="text-[16px] font-semibold tracking-tight truncate px-2 text-center">
            {title}
          </h1>

          <div className="min-w-[68px] flex items-center justify-end pr-1">
            {rightAction}
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
        {children}
      </div>

      <div
        className={`shrink-0 flex justify-center pt-2 ${
          isDark ? "bg-[#0d1117]" : "bg-[#f2f2f7]"
        }`}
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        <button
          type="button"
          onClick={onGoHome}
          aria-label="Return to iPhone Home Screen"
          className="px-10 py-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500 rounded-full"
        >
          <span
            className={`block w-32 h-1.5 rounded-full ${
              isDark ? "bg-white/50" : "bg-gray-900/30"
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default IOSAppSheet;
