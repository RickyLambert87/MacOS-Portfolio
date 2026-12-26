import { useState } from "react";
import { locations } from "#constants";
import {
  ChevronRight,
  ExternalLink,
  FileText,
  Folder,
  Image as ImageIcon,
} from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const ROOT_LOCATIONS = Object.values(locations);

const getItemSubtitle = (item) => {
  if (item.tagline) return item.tagline;
  if (item.kind === "folder") {
    const count = item.children?.length ?? 0;
    return `Folder · ${count} ${count === 1 ? "item" : "items"}`;
  }
  if (item.fileType === "url") {
    if (item.href?.includes("github.com")) return "View source on GitHub";
    if (item.name?.toLowerCase().startsWith("play ")) return "Play live in browser";
    return "Open live interactive demo";
  }
  if (item.fileType === "img") return "Screenshot preview";
  if (item.fileType === "pdf") return "PDF document";
  return "Project overview & stack";
};

const buildInitialStack = (initialFolder) => {
  if (!initialFolder) return [locations.work];
  const isRoot = ROOT_LOCATIONS.some((loc) => loc.id === initialFolder.id);
  if (isRoot) return [initialFolder];
  const parent = ROOT_LOCATIONS.find((loc) =>
    loc.children?.some((child) => child.id === initialFolder.id)
  );
  return [parent || locations.work, initialFolder];
};

const MobileFilesApp = ({ initialFolder, onGoHome, onOpenResume }) => {
  const [stack, setStack] = useState(() => buildInitialStack(initialFolder));
  const [previewItem, setPreviewItem] = useState(null);

  const currentFolder = stack[stack.length - 1];
  const isAtRoot = stack.length === 1;

  const handleBack = () => {
    if (previewItem) {
      setPreviewItem(null);
      return;
    }
    if (stack.length > 1) {
      setStack((prev) => prev.slice(0, -1));
      return;
    }
    onGoHome();
  };

  const handleSelectRoot = (loc) => {
    setPreviewItem(null);
    setStack([loc]);
  };

  const handleOpenItem = (item) => {
    if (item.fileType === "pdf") {
      onOpenResume();
      return;
    }
    if (item.kind === "folder") {
      setStack((prev) => [...prev, item]);
      return;
    }
    if (["url", "fig"].includes(item.fileType) && item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    setPreviewItem(item);
  };

  const title = previewItem ? previewItem.name : currentFolder.name;
  const backLabel = previewItem
    ? currentFolder.name
    : stack.length > 1
      ? stack[stack.length - 2].name
      : "Home";

  return (
    <IOSAppSheet
      title={title}
      backLabel={backLabel}
      onBack={handleBack}
      onGoHome={onGoHome}
    >
      {previewItem ? (
        <div className="p-4">
          {previewItem.fileType === "img" && previewItem.imageUrl ? (
            <div className="rounded-2xl bg-white p-3 shadow-sm border border-gray-200/70">
              <img
                src={previewItem.imageUrl}
                alt={previewItem.name}
                className="w-full max-h-[68vh] object-contain rounded-xl bg-gray-50"
              />
            </div>
          ) : (
            <article className="rounded-2xl bg-white p-5 shadow-sm border border-gray-200/70 space-y-4">
              {previewItem.image && (
                <img
                  src={previewItem.image}
                  alt={previewItem.name}
                  className={
                    previewItem.imageStyle === "avatar"
                      ? "size-28 mx-auto rounded-full object-cover border-4 border-gray-100 shadow-sm"
                      : "w-full aspect-[16/10] rounded-xl object-cover border border-gray-200 shadow-sm"
                  }
                />
              )}
              {previewItem.subtitle && (
                <h2 className="text-lg font-bold text-gray-900">
                  {previewItem.subtitle}
                </h2>
              )}
              <div className="space-y-3 text-[15px] leading-relaxed text-gray-700">
                {previewItem.description?.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </article>
          )}
        </div>
      ) : (
        <div className="p-4 space-y-4">
          {isAtRoot && (
            <div
              role="tablist"
              aria-label="Folder categories"
              className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1"
            >
              {ROOT_LOCATIONS.map((loc) => {
                const selected = loc.id === currentFolder.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectRoot(loc)}
                    className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#007AFF] text-white shadow-sm"
                        : "bg-white text-gray-700 border border-gray-200/80"
                    }`}
                  >
                    {loc.name}
                  </button>
                );
              })}
            </div>
          )}

          <div className="rounded-2xl bg-white shadow-sm border border-gray-200/70 overflow-hidden">
            <ul className="divide-y divide-gray-100">
              {currentFolder.children?.map((item) => {
                const isThumb = item.fileType === "img";
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleOpenItem(item)}
                      className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left active:bg-gray-100 transition-colors cursor-pointer"
                    >
                      <span
                        className={`rounded-xl bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden ${
                          isThumb ? "w-14 h-10 border border-gray-200" : "size-10"
                        }`}
                      >
                        {item.icon ? (
                          <img
                            src={item.icon}
                            alt=""
                            loading="lazy"
                            className={
                              isThumb
                                ? "size-full object-cover"
                                : "size-8 object-contain"
                            }
                          />
                        ) : item.kind === "folder" ? (
                          <Folder className="size-5 text-[#007AFF]" />
                        ) : item.fileType === "img" ? (
                          <ImageIcon className="size-5 text-sky-600" />
                        ) : (
                          <FileText className="size-5 text-gray-600" />
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] font-semibold text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">
                          {getItemSubtitle(item)}
                        </p>
                      </div>

                      {["url", "fig"].includes(item.fileType) ? (
                        <ExternalLink className="size-4 text-[#007AFF] shrink-0" />
                      ) : (
                        <ChevronRight className="size-4 text-gray-400 shrink-0" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </IOSAppSheet>
  );
};

export default MobileFilesApp;
