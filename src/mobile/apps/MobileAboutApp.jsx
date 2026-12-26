import { useState } from "react";
import { locations } from "#constants";
import { asset } from "#lib/asset";
import { Gamepad2, Mail, X } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const aboutItems = locations.about?.children ?? [];
const bioItem = aboutItems.find((item) => item.fileType === "txt");
const aboutPhotos = aboutItems.filter((item) => item.fileType === "img");

const MobileAboutApp = ({ onGoHome, onOpenApp }) => {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <IOSAppSheet title="About Me" onBack={onGoHome} onGoHome={onGoHome}>
      <div className="p-4 space-y-4 pb-6">
        {/* Warm, relaxed personal card */}
        <section className="rounded-3xl bg-white p-5 shadow-sm border border-gray-200/80 space-y-4">
          <div className="flex flex-col items-center text-center space-y-2.5 pt-1">
            <img
              src={bioItem?.image || asset("/images/me.webp")}
              alt="Ricky"
              className="size-24 rounded-full object-cover ring-4 ring-gray-100 shadow-md"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {bioItem?.subtitle || "Hey, I'm Ricky"}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                UK &middot; Builder, tinkerer &amp; gamer
              </p>
            </div>
          </div>

          <div className="space-y-3 text-[15px] leading-relaxed text-gray-700 pt-1">
            {bioItem?.description?.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Personal Photo Strip */}
        {aboutPhotos.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-xs font-semibold text-gray-500 px-1">
              A few photos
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

        {/* Two simple casual actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onOpenApp("games")}
            className="min-h-[46px] rounded-2xl bg-white border border-gray-200/90 text-gray-900 text-sm font-semibold flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] transition-transform cursor-pointer"
          >
            <Gamepad2 className="size-4 text-indigo-600" />
            Play My Games
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("contact")}
            className="min-h-[46px] rounded-2xl bg-[#007AFF] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] transition-transform cursor-pointer"
          >
            <Mail className="size-4" />
            Say Hello
          </button>
        </div>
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
