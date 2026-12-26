import { lazy, Suspense, useEffect, useState } from "react";
import { locations } from "#constants";
import IOSHomeScreen from "./IOSHomeScreen";
import MobileFilesApp from "./apps/MobileFilesApp";
import MobileAboutApp from "./apps/MobileAboutApp";
import MobileTerminalApp from "./apps/MobileTerminalApp";
import MobileSafariApp from "./apps/MobileSafariApp";
import MobilePhotosApp from "./apps/MobilePhotosApp";
import MobileContactApp from "./apps/MobileContactApp";

const MobileResumeApp = lazy(() => import("./apps/MobileResumeApp"));

const MobileShell = () => {
  const [activeApp, setActiveApp] = useState(null);
  const [filesStartFolder, setFilesStartFolder] = useState(locations.work);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && activeApp) {
        setActiveApp(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeApp]);

  const handleOpenApp = (appId) => {
    if (appId === "games") {
      setFilesStartFolder(locations.games);
      setActiveApp("files");
      return;
    }
    if (appId === "archive") {
      setFilesStartFolder(locations.trash);
      setActiveApp("files");
      return;
    }
    if (appId === "files") {
      setFilesStartFolder(locations.work);
      setActiveApp("files");
      return;
    }
    setActiveApp(appId);
  };

  const handleOpenProject = (project) => {
    setFilesStartFolder(project);
    setActiveApp("files");
  };

  const goHome = () => setActiveApp(null);

  return (
    <main className="w-dvw h-dvh overflow-hidden relative">
      <IOSHomeScreen
        onOpenApp={handleOpenApp}
        onOpenProject={handleOpenProject}
      />

      {activeApp === "files" && (
        <MobileFilesApp
          initialFolder={filesStartFolder}
          onGoHome={goHome}
          onOpenResume={() => setActiveApp("resume")}
        />
      )}

      {activeApp === "about" && (
        <MobileAboutApp
          onGoHome={goHome}
          onOpenApp={handleOpenApp}
        />
      )}

      {activeApp === "terminal" && <MobileTerminalApp onGoHome={goHome} />}

      {activeApp === "safari" && <MobileSafariApp onGoHome={goHome} />}

      {activeApp === "photos" && <MobilePhotosApp onGoHome={goHome} />}

      {activeApp === "contact" && <MobileContactApp onGoHome={goHome} />}

      {activeApp === "resume" && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-40 bg-[#f2f2f7] flex items-center justify-center text-sm text-gray-600">
              Loading Resume…
            </div>
          }
        >
          <MobileResumeApp onGoHome={goHome} />
        </Suspense>
      )}
    </main>
  );
};

export default MobileShell;
