import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useRef } from "react";

const WindowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const focusWindow = useWindowStore((state) => state.focusWindow);
    const { isOpen, zIndex } = useWindowStore((state) => state.windows[windowKey]);
    const ref = useRef(null);

    useGSAP(() => {
      const el = ref.current;
      if (!el || !isOpen) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(el, { scale: 1, opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        el,
        { scale: 0.9, opacity: 0, y: 28 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power3.out",
        }
      );
    }, [isOpen]);

    useGSAP(() => {
      const el = ref.current;
      if (!el || !isOpen) return;

      const handle = el.querySelector(".window-header") || el;
      const [instance] = Draggable.create(el, {
        trigger: handle,
        bounds: "main",
        onPress: () => focusWindow(windowKey),
      });

      return () => instance.kill();
    }, [isOpen]);

    if (!isOpen) return null;

    return (
      <section
        id={windowKey}
        ref={ref}
        style={{ zIndex }}
        className="absolute"
        onMouseDown={() => focusWindow(windowKey)}
      >
        <Component {...props} />
      </section>
    );
  };

  Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
};

export default WindowWrapper;
