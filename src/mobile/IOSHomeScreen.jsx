import { locations } from "#constants";
import { asset } from "#lib/asset";
import { FileText, FolderOpen, User } from "lucide-react";
import IOSStatusBar from "./IOSStatusBar";
import IOSDock from "./IOSDock";

const HOME_APPS = [
  { id: "files", label: "Portfolio", icon: asset("/images/finder.png") },
  { id: "games", label: "Games", icon: asset("/images/games-app.svg") },
  { id: "about", label: "About Me", custom: "about" },
  { id: "terminal", label: "Skills", icon: asset("/images/terminal.png") },
  { id: "safari", label: "Articles", icon: asset("/images/safari.png") },
  { id: "photos", label: "Photos", icon: asset("/images/photos.png") },
  { id: "contact", label: "Contact", icon: asset("/images/contact.png") },
  { id: "archive", label: "Archive", icon: asset("/images/trash.webp"), framed: true },
];

const featuredProjects = locations.work?.children ?? [];

const IOSHomeScreen = ({ onOpenApp, onOpenProject }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between bg-gradient-to-b from-black/15 via-transparent to-black/30">
      <IOSStatusBar tone="light" />

      <div className="flex-1 min-h-0 overflow-y-auto px-5 pt-2 pb-2 flex flex-col gap-4 max-w-[430px] w-full mx-auto">
        {/* Top 4x2 iOS Intro Glass Widget */}
        <section
          aria-label="Profile overview"
          className="rounded-[26px] bg-white/12 backdrop-blur-2xl border border-white/18 p-4 shadow-2xl text-white"
        >
          <div className="flex items-center gap-3.5">
            <div className="relative shrink-0">
              <img
                src={asset("/images/me.webp")}
                alt="Ricky"
                className="size-14 rounded-2xl object-cover border border-white/25 shadow-md"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 size-3.5 rounded-full bg-emerald-400 border-2 border-[#14161d]"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/65">
                Ricky-Dev
              </p>
              <h1 className="text-[19px] font-bold leading-tight truncate">
                Hey, I&apos;m Ricky
              </h1>
              <p className="text-xs text-white/80 mt-0.5">
                Full-Stack, AI &amp; Web3 Developer
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3.5">
            <button
              type="button"
              onClick={() => onOpenApp("about")}
              className="min-h-[40px] rounded-xl bg-white/16 hover:bg-white/22 active:scale-[0.98] transition-all text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <User className="size-3.5" />
              About Me
            </button>
            <button
              type="button"
              onClick={() => onOpenApp("resume")}
              className="min-h-[40px] rounded-xl bg-[#007AFF] hover:bg-[#0071eb] active:scale-[0.98] transition-all text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <FileText className="size-3.5" />
              View Resume
            </button>
          </div>
        </section>

        {/* 4-column iOS App Grid */}
        <section aria-label="Portfolio apps">
          <div className="grid grid-cols-4 gap-x-4 gap-y-3.5">
            {HOME_APPS.map(({ id, label, icon, custom, framed }) => (
              <button
                key={id}
                type="button"
                onClick={() => onOpenApp(id)}
                className="flex flex-col items-center gap-1.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400 rounded-2xl"
              >
                <span
                  className={`size-[58px] rounded-[15px] flex items-center justify-center transition-transform duration-150 active:scale-90 shadow-lg overflow-hidden ${
                    framed
                      ? "bg-white/15 backdrop-blur-xl border border-white/25 p-2"
                      : ""
                  }`}
                >
                  {custom === "about" ? (
                    <span className="size-full rounded-[15px] bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center text-white border border-white/25">
                      <User className="size-7 stroke-[2]" />
                    </span>
                  ) : custom === "resume" ? (
                    <span className="size-full rounded-[15px] bg-gradient-to-br from-rose-500 to-red-600 flex flex-col items-center justify-center text-white border border-white/25">
                      <FileText className="size-6 stroke-[2]" />
                      <span className="text-[9px] font-bold tracking-wider uppercase mt-0.5">
                        PDF
                      </span>
                    </span>
                  ) : (
                    <img
                      src={icon}
                      alt=""
                      className="size-full object-contain drop-shadow"
                    />
                  )}
                </span>
                <span className="text-[11px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] leading-tight text-center">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Pinned Featured Projects 2x3 Glass Widget */}
        <section
          aria-label="Featured projects"
          className="rounded-[24px] bg-white/12 backdrop-blur-2xl border border-white/18 p-3.5 shadow-xl text-white"
        >
          <div className="flex items-center justify-between mb-2.5 px-1">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
              Featured Projects ({featuredProjects.length})
            </h2>
            <button
              type="button"
              onClick={() => onOpenApp("files")}
              className="text-[11px] font-semibold text-sky-300 cursor-pointer"
            >
              See All
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {featuredProjects.map((project, idx) => {
              const isFullWidthSpotlight =
                idx === 0 && featuredProjects.length % 2 === 1;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className={`${
                    isFullWidthSpotlight ? "col-span-2" : ""
                  } min-h-[46px] px-2.5 py-1.5 rounded-2xl bg-white/10 hover:bg-white/16 active:scale-[0.97] border border-white/12 flex items-center gap-2 text-left transition-all cursor-pointer`}
                >
                  <span className="size-7 rounded-xl bg-sky-500/25 border border-sky-300/30 flex items-center justify-center shrink-0">
                    <FolderOpen className="size-3.5 text-sky-200" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[12px] font-semibold text-white truncate leading-tight">
                        {project.name}
                      </p>
                      {isFullWidthSpotlight && (
                        <span className="px-1.5 py-0.2 rounded-full bg-amber-400/20 border border-amber-300/35 text-[9px] font-bold uppercase tracking-wider text-amber-200 shrink-0">
                          New
                        </span>
                      )}
                    </div>
                    {project.tagline && (
                      <p className="text-[10px] text-white/70 truncate mt-0.5 leading-tight">
                        {project.tagline}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <IOSDock onOpenApp={onOpenApp} />
    </div>
  );
};

export default IOSHomeScreen;
