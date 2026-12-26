import { dockApps, locations } from "#constants";
import { asset } from "#lib/asset";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { Tooltip } from "react-tooltip";
import { gsap } from "gsap";
import useWindowStore from "#store/window";
import useLocationStore from "#store/location";

const GAME_IDS = new Set(locations.games.children.map((g) => g.id));
const TRASH_IDS = new Set(locations.trash.children.map((t) => t.id));

const Dock = () => {
  const { openWindow, closeWindow, windows } = useWindowStore();
  const { activeLocation, setActiveLocation } = useLocationStore();
  const dockRef = useRef(null);

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const icons = dock.querySelectorAll(".dock-icon");

    const animateIcons = (mouseX) => {
      const { left } = dock.getBoundingClientRect();
      icons.forEach((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();
        const center = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - center);
        const intensity = Math.exp(-(distance ** 2.5) / 20000);

        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          y: -15 * intensity,
          duration: 0.2,
          ease: "power1.out",
        });
      });
    };

    const handleMouseMove = (e) => {
      const { left } = dock.getBoundingClientRect();
      animateIcons(e.clientX - left);
    };

    const resetIcons = () =>
      icons.forEach((icon) =>
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power1.out",
        })
      );

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);

    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", resetIcons);
    };
  }, []);

  const inGames =
    activeLocation?.type === "games" || GAME_IDS.has(activeLocation?.id);
  const inTrash =
    activeLocation?.type === "trash" || TRASH_IDS.has(activeLocation?.id);

  const toggleApp = (app) => {
    if (!app.canOpen) return;

    if (app.id === "games") {
      if (windows.finder?.isOpen && inGames) {
        closeWindow("finder");
      } else {
        setActiveLocation(locations.games);
        openWindow("finder");
      }
      return;
    }

    if (app.id === "trash") {
      if (windows.finder?.isOpen && inTrash) {
        closeWindow("finder");
      } else {
        setActiveLocation(locations.trash);
        openWindow("finder");
      }
      return;
    }

    const win = windows[app.id];
    if (!win) return;

    if (app.id === "finder" && windows.finder?.isOpen && (inGames || inTrash)) {
      setActiveLocation(locations.work);
      return;
    }

    if (win.isOpen) {
      closeWindow(app.id);
    } else {
      if (app.id === "finder" && (inGames || inTrash)) {
        setActiveLocation(locations.work);
      }
      openWindow(app.id);
    }
  };

  const isAppOpen = (id) => {
    if (id === "games") {
      return Boolean(windows.finder?.isOpen && inGames);
    }
    if (id === "trash") {
      return Boolean(windows.finder?.isOpen && inTrash);
    }
    if (id === "finder") {
      return Boolean(windows.finder?.isOpen && !inGames && !inTrash);
    }
    return Boolean(windows[id]?.isOpen);
  };

  return (
    <section id="dock" aria-label="Application dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ id, name, icon, canOpen }) => {
          const active = isAppOpen(id);
          return (
            <div key={id} className="flex items-center">
              {id === "trash" && (
                <span
                  aria-hidden="true"
                  className="w-px h-10 bg-white/25 mx-1.5 mb-2"
                />
              )}
              <div className="relative flex flex-col items-center justify-center">
                <button
                  type="button"
                  className="dock-icon focus-visible:outline-2 focus-visible:outline-blue-400 rounded-xl"
                  aria-label={name}
                  aria-pressed={active}
                  data-tooltip-id="dock-tooltip"
                  data-tooltip-content={name}
                  data-tooltip-delay-show={150}
                  disabled={!canOpen}
                  onClick={() => toggleApp({ id, canOpen })}
                >
                  <img
                    src={asset(`/images/${icon}`)}
                    alt={name}
                    loading="lazy"
                    className={canOpen ? "" : "opacity-60"}
                  />
                </button>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 size-1 rounded-full transition-opacity duration-200 ${
                    active ? "bg-white/95 opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>
          );
        })}
        <Tooltip id="dock-tooltip" className="tooltip" />
      </div>
    </section>
  );
};

export default Dock;
