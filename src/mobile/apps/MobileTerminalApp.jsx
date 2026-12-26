import { techStack } from "#constants";
import { Check, Flag, Terminal as TerminalIcon } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const MobileTerminalApp = ({ onGoHome }) => {
  return (
    <IOSAppSheet
      title="Skills"
      theme="dark"
      onBack={onGoHome}
      onGoHome={onGoHome}
    >
      <div className="p-4 pb-6 space-y-4 font-roboto">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 flex items-center gap-2.5 text-sm">
          <TerminalIcon className="size-4 text-emerald-400 shrink-0" />
          <p className="text-gray-200">
            <span className="text-emerald-400 font-bold">@Ricky %</span> show
            tech stack
          </p>
        </div>

        <div className="space-y-3">
          {techStack.map(({ category, items }) => (
            <section
              key={category}
              className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-emerald-400">
                <Check className="size-4 shrink-0" />
                <h2 className="text-sm font-bold tracking-wide uppercase">
                  {category}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg bg-emerald-400/12 border border-emerald-400/25 text-emerald-200 text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="rounded-2xl bg-white/5 border border-dashed border-white/15 p-4 space-y-1.5 text-xs">
          <p className="flex items-center gap-2 text-emerald-400">
            <Check className="size-4 shrink-0" />
            {techStack.length} of {techStack.length} stacks loaded successfully
          </p>
          <p className="flex items-center gap-2 text-gray-400">
            <Flag className="size-3.5 shrink-0" />
            render time: 6ms
          </p>
        </footer>
      </div>
    </IOSAppSheet>
  );
};

export default MobileTerminalApp;
