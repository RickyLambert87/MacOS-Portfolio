import { useState } from "react";
import { locations } from "#constants";
import { asset } from "#lib/asset";
import {
  ChevronRight,
  Code2,
  FileText,
  FolderOpen,
  Gamepad2,
  Mail,
  MapPin,
  X,
} from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const aboutItems = locations.about?.children ?? [];
const bioItem = aboutItems.find((item) => item.fileType === "txt");
const aboutPhotos = aboutItems.filter((item) => item.fileType === "img");
const projectCount = locations.work?.children?.length ?? 0;
const gamesCount = locations.games?.children?.length ?? 0;

const QUICK_LINKS = [
  {
    id: "files",
    label: "Explore Projects",
    sub: `${projectCount} public builds & live demos`,
    icon: FolderOpen,
    tint: "bg-blue-500",
  },
  {
    id: "games",
    label: "Playable Games",
    sub: `${gamesCount} browser games built from scratch`,
    icon: Gamepad2,
    tint: "bg-indigo-500",
  },
  {
    id: "terminal",
    label: "Tech Stack & Skills",
    sub: "React 19, Next.js 15, Postgres, AI & Web3",
    icon: Code2,
    tint: "bg-emerald-500",
  },
  {
    id: "resume",
    label: "Curriculum Vitae",
    sub: "Executive CV reader & printable A4 PDF",
    icon: FileText,
    tint: "bg-rose-500",
  },
  {
    id: "contact",
    label: "Get in Touch",
    sub: "Direct email & GitHub profile",
    icon: Mail,
    tint: "bg-slate-800",
  },
];

const MobileAboutApp = ({ onGoHome, onOpenApp }) => {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <IOSAppSheet title="About Me" onBack={onGoHome} onGoHome={onGoHome}>
      <div className="p-4 space-y-4 pb-6">
        {/* Executive Dark Header + Bio Card */}
        <section className="rounded-3xl bg-white shadow-sm border border-gray-200/80 overflow-hidden">
          <div className="bg-gradient-to-br from-[#0f172a] via-[#131d35] to-[#111827] px-5 py-5 text-white flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={bioItem?.image || asset("/images/me.webp")}
                alt="Ricky Lambert"
                className="size-18 rounded-2xl object-cover ring-2 ring-white/25 shadow-lg"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 size-3.5 rounded-full bg-emerald-400 ring-2 ring-[#0f172a]"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold tracking-tight text-white">
                Ricky Lambert
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Full-Stack Software Developer
              </p>
              <p className="inline-flex items-center gap-1 text-[11px] text-slate-400 mt-1">
                <MapPin className="size-3" />
                United Kingdom &middot; Open to Opportunities
              </p>
            </div>
          </div>

          <div className="p-5 space-y-3 text-[14.5px] leading-relaxed text-gray-700">
            {bioItem?.description?.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {aboutPhotos.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 px-1">
              Snapshots
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {aboutPhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  className="aspect-square rounded-2xl overflow-hidden bg-gray-200 shadow-sm cursor-pointer active:scale-95 transition-transform"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.name}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 px-1">
            Explore Portfolio
          </h3>
          <div className="rounded-2xl bg-white shadow-sm border border-gray-200/80 overflow-hidden">
            <ul className="divide-y divide-gray-100">
              {QUICK_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onOpenApp(item.id)}
                      className="w-full min-h-[56px] px-4 py-2.5 flex items-center gap-3 text-left active:bg-gray-100 transition-colors cursor-pointer"
                    >
                      <span
                        className={`size-8 rounded-lg ${item.tint} text-white flex items-center justify-center shrink-0`}
                      >
                        <Icon className="size-4" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[15px] font-semibold text-gray-900">
                          {item.label}
                        </p>
                        <p className="text-xs text-gray-500">{item.sub}</p>
                      </div>
                      <ChevronRight className="size-4 text-gray-400 shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.name}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            aria-label="Close photo preview"
            className="absolute top-12 right-4 size-11 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="size-5" />
          </button>
          <img
            src={activePhoto.imageUrl}
            alt={activePhoto.name}
            className="max-w-full max-h-[75vh] object-contain rounded-xl"
            onClick={(event) => event.stopPropagation()}
          />
          <p className="text-sm text-white/80 mt-4">{activePhoto.name}</p>
        </div>
      )}
    </IOSAppSheet>
  );
};

export default MobileAboutApp;
