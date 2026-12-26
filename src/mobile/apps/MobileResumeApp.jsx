import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import { asset } from "#lib/asset";
import IOSAppSheet from "../IOSAppSheet";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const RESUME_PDF_URL = asset("/files/resume.pdf");

const MobileResumeApp = ({ onGoHome }) => {
  const containerRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(340);
  const [numPages, setNumPages] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const nextWidth = Math.max(260, Math.min(620, Math.floor(el.clientWidth - 24)));
      setPageWidth(nextWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <IOSAppSheet
      title="Resume.pdf"
      onBack={onGoHome}
      onGoHome={onGoHome}
      rightAction={
        <a
          href={RESUME_PDF_URL}
          download
          aria-label="Download Resume PDF"
          className="min-h-[44px] px-2 inline-flex items-center gap-1 text-sm font-semibold text-[#007AFF] active:opacity-60"
        >
          <Download className="size-4" />
          <span>Save</span>
        </a>
      }
    >
      <div ref={containerRef} className="p-3 flex flex-col items-center gap-3">
        <Document
          file={RESUME_PDF_URL}
          onLoadSuccess={({ numPages: loadedPages }) => setNumPages(loadedPages)}
          loading={
            <div className="w-full rounded-2xl bg-white p-10 text-center text-sm text-gray-500 shadow-sm">
              Loading resume…
            </div>
          }
          error={
            <div className="w-full rounded-2xl bg-white p-6 text-center space-y-3 shadow-sm">
              <p className="text-sm text-gray-600">
                Could not preview the PDF on this browser.
              </p>
              <a
                href={RESUME_PDF_URL}
                download
                className="min-h-[44px] px-5 rounded-xl bg-[#007AFF] text-white text-sm font-semibold inline-flex items-center gap-2"
              >
                <Download className="size-4" />
                Download Resume.pdf
              </a>
            </div>
          }
        >
          {Array.from({ length: numPages }, (_, index) => (
            <div
              key={`mobile_page_${index + 1}`}
              className="rounded-xl overflow-hidden shadow-md bg-white mb-3"
            >
              <Page
                pageNumber={index + 1}
                width={pageWidth}
                renderTextLayer
                renderAnnotationLayer
              />
            </div>
          ))}
        </Document>

        <a
          href={RESUME_PDF_URL}
          download
          className="w-full max-w-sm min-h-[48px] rounded-2xl bg-[#007AFF] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
        >
          <Download className="size-4" />
          Download Full PDF
        </a>
      </div>
    </IOSAppSheet>
  );
};

export default MobileResumeApp;
