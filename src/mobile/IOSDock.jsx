import { FileText } from "lucide-react";
import { asset } from "#lib/asset";

const DOCK_ITEMS = [
  { id: "files", label: "Portfolio", icon: asset("/images/finder.png") },
  { id: "terminal", label: "Skills", icon: asset("/images/terminal.png") },
  { id: "resume", label: "Resume", isResume: true },
  { id: "contact", label: "Contact", icon: asset("/images/contact.png") },
];

const IOSDock = ({ onOpenApp }) => {
  return (
    <div
      className="w-full px-4 pt-2 shrink-0 flex flex-col items-center gap-2.5"
      style={{ paddingBottom: "max(0.65rem, env(safe-area-inset-bottom))" }}
    >
      <nav
        aria-label="iPhone dock"
        className="w-full max-w-[360px] rounded-[28px] bg-white/18 backdrop-blur-2xl border border-white/20 px-4 py-2.5 shadow-2xl flex items-center justify-around"
      >
        {DOCK_ITEMS.map(({ id, label, icon, isResume }) => (
          <button
            key={id}
            type="button"
            onClick={() => onOpenApp(id)}
            aria-label={`Open ${label}`}
            className="size-[54px] rounded-[14px] flex items-center justify-center transition-transform duration-150 active:scale-90 focus-visible:outline-2 focus-visible:outline-blue-400 cursor-pointer"
          >
            {isResume ? (
              <span className="size-full rounded-[14px] bg-gradient-to-br from-rose-500 to-red-600 shadow-md flex flex-col items-center justify-center text-white border border-white/20">
                <FileText className="size-6 stroke-[2]" />
                <span className="text-[9px] font-bold tracking-wider uppercase mt-0.5">
                  CV
                </span>
              </span>
            ) : (
              <img
                src={icon}
                alt=""
                className="size-full object-contain drop-shadow-md rounded-[14px]"
              />
            )}
          </button>
        ))}
      </nav>

      <div
        aria-hidden="true"
        className="w-32 h-1 rounded-full bg-white/65"
      />
    </div>
  );
};

export default IOSDock;
