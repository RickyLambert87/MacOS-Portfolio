import { lazy, Suspense, useEffect } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

import { Dock, Home, NavBar, Welcome } from "#components";
import useWindowStore from "#store/window";
import useIsMobile from "./hooks/useIsMobile";

gsap.registerPlugin(Draggable);

const MobileShell = lazy(() => import("./mobile/MobileShell"));

const Terminal = lazy(() => import("#windows/Terminal"));
const Safari = lazy(() => import("#windows/Safari"));
const Resume = lazy(() => import("#windows/Resume"));
const Finder = lazy(() => import("#windows/Finder"));
const Text = lazy(() => import("#windows/Text"));
const Image = lazy(() => import("#windows/Image"));
const Contact = lazy(() => import("#windows/Contact"));
const Photos = lazy(() => import("#windows/Photos"));

const WINDOW_COMPONENTS = [
  ["terminal", Terminal],
  ["safari", Safari],
  ["resume", Resume],
  ["finder", Finder],
  ["txtfile", Text],
  ["imgfile", Image],
  ["contact", Contact],
  ["photos", Photos],
];

const DesktopShell = () => {
  const windows = useWindowStore((state) => state.windows);
  const closeTopWindow = useWindowStore((state) => state.closeTopWindow);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeTopWindow();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeTopWindow]);

  return (
    <main>
      <NavBar />
      <Welcome />
      <Dock />
      <Home />

      <Suspense fallback={null}>
        {WINDOW_COMPONENTS.map((entry) => {
          const [key, WindowComponent] = entry;
          return windows[key]?.isOpen ? <WindowComponent key={key} /> : null;
        })}
      </Suspense>
    </main>
  );
};

const App = () => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Suspense fallback={<main className="w-dvw h-dvh" />}>
        <MobileShell />
      </Suspense>
    );
  }

  return <DesktopShell />;
};

export default App;
