import { immer } from "zustand/middleware/immer";
import { create } from "zustand";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants";

const useWindowStore = create(
  immer((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,

    openWindow: (windowKey, data = null) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (!win) return;
        win.isOpen = true;
        win.zIndex = state.nextZIndex++;
        win.data = data ?? win.data;
      }),

    closeWindow: (windowKey) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (!win) return;
        win.isOpen = false;
        win.zIndex = INITIAL_Z_INDEX;
        win.data = null;
      }),

    focusWindow: (windowKey) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (!win || !win.isOpen) return;
        win.zIndex = state.nextZIndex++;
      }),

    closeTopWindow: () =>
      set((state) => {
        let topKey = null;
        let topZ = -1;
        for (const [key, win] of Object.entries(state.windows)) {
          if (win.isOpen && win.zIndex > topZ) {
            topZ = win.zIndex;
            topKey = key;
          }
        }
        if (!topKey) return;
        state.windows[topKey].isOpen = false;
        state.windows[topKey].zIndex = INITIAL_Z_INDEX;
        state.windows[topKey].data = null;
      }),
  }))
);

export default useWindowStore;
