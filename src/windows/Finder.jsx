import { WindowControls } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import clsx from "clsx";
import { ChevronLeft, Search } from "lucide-react";

const ROOT_LOCATIONS = Object.values(locations);

const findParentLocation = (locationId) => {
  for (const root of ROOT_LOCATIONS) {
    if (root.children?.some((child) => child.id === locationId && child.kind === "folder")) {
      return root;
    }
  }
  return null;
};

const Finder = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const { activeLocation, setActiveLocation } = useLocationStore();

  const parentLocation = findParentLocation(activeLocation?.id);

  const openItem = (item) => {
    if (item.fileType === "pdf") return openWindow("resume");
    if (item.kind === "folder") return setActiveLocation(item);
    if (["fig", "url"].includes(item.fileType) && item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    openWindow(`${item.fileType}${item.kind}`, item);
  };

  const renderList = (name, items) => (
    <div>
      <h3>{name}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => setActiveLocation(item)}
            className={clsx(
              item.id === activeLocation.id ? "active" : "not-active"
            )}
          >
            <img src={item.icon} className="w-4 shrink-0" alt="" aria-hidden="true" />
            <p className="text-sm font-medium truncate">{item.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <div className="window-header">
        <div className="flex items-center gap-3">
          <WindowControls target="finder" />
          {parentLocation && (
            <button
              type="button"
              onMouseDown={(event) => event.stopPropagation()}
              onClick={() => setActiveLocation(parentLocation)}
              className="inline-flex items-center gap-0.5 text-xs font-medium text-gray-600 hover:text-gray-900 px-1.5 py-0.5 rounded hover:bg-gray-200/70 cursor-pointer transition-colors"
            >
              <ChevronLeft className="size-3.5" />
              {parentLocation.name}
            </button>
          )}
        </div>
        <p className="font-semibold text-gray-700 text-xs truncate px-2">
          {activeLocation?.name ?? "Finder"}
        </p>
        <Search className="icon" />
      </div>
      <div className="bg-white flex h-full min-h-[450px]">
        <div className="sidebar">
          {renderList("Favourites", ROOT_LOCATIONS)}
          {renderList("My Projects", locations.work.children)}
        </div>
        <ul className="content">
          {activeLocation?.children.map((item) => {
            const isThumbnail = item.fileType === "img";
            return (
              <li
                key={item.id}
                className="group"
                onClick={() => openItem(item)}
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  loading="lazy"
                  className={isThumbnail ? "finder-thumb" : "finder-icon"}
                />
                <p>{item.name}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;
