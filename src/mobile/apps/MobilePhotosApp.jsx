import { useState } from "react";
import { gallery } from "#constants";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const MobilePhotosApp = ({ onGoHome }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedPhoto =
    selectedIndex !== null ? gallery[selectedIndex] : null;

  const showPrevious = (event) => {
    event.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const showNext = (event) => {
    event.stopPropagation();
    setSelectedIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <IOSAppSheet
      title="Photos"
      onBack={onGoHome}
      onGoHome={onGoHome}
      rightAction={
        <span className="text-xs font-medium text-gray-500">
          {gallery.length} items
        </span>
      }
    >
      <div className="p-4 space-y-4">
        <div className="px-1">
          <h2 className="text-2xl font-bold text-gray-900">My Memories</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Tap any photo to view full screen
          </p>
        </div>

        <ul className="grid grid-cols-3 gap-1.5">
          {gallery.map(({ id, img, title }, index) => (
            <li
              key={id}
              className={index === 0 ? "col-span-2 row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="w-full h-full aspect-square rounded-xl overflow-hidden bg-gray-200 block cursor-pointer active:scale-[0.98] transition-transform"
              >
                <img
                  src={img}
                  alt={title || `Photo ${id}`}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title || "Photo preview"}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 text-white"
          style={{
            paddingTop: "max(1rem, env(safe-area-inset-top))",
            paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
          }}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-white/75">
              {selectedIndex + 1} of {gallery.length}
            </span>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo viewer"
              className="size-11 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <X className="size-5" />
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center my-4"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedPhoto.img}
              alt={selectedPhoto.title || `Photo ${selectedPhoto.id}`}
              className="max-w-full max-h-[68vh] object-contain rounded-xl"
            />
          </div>

          <div
            className="flex items-center justify-between gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous photo"
              className="size-11 rounded-full bg-white/15 flex items-center justify-center cursor-pointer active:bg-white/25"
            >
              <ChevronLeft className="size-5" />
            </button>
            <p className="text-sm font-medium text-white/90 truncate">
              {selectedPhoto.title || `Gallery ${selectedPhoto.id}`}
            </p>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="size-11 rounded-full bg-white/15 flex items-center justify-center cursor-pointer active:bg-white/25"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      )}
    </IOSAppSheet>
  );
};

export default MobilePhotosApp;
