import { useState } from "react";
import { WindowControls } from "#components";
import { asset } from "#lib/asset";
import WindowWrapper from "#hoc/WindowWrapper";
import { Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const RESUME_PDF_URL = asset("/files/resume.pdf");

const Resume = () => {
  const [numPages, setNumPages] = useState(1);

  return (
    <>
      <div className="window-header">
        <WindowControls target="resume" />
        <h2>Resume.pdf</h2>
        <a
          href={RESUME_PDF_URL}
          download
          className="cursor-pointer"
          title="Download Resume"
          aria-label="Download Resume PDF"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <Download className="icon" />
        </a>
      </div>
      <div className="max-h-[75vh] overflow-y-auto bg-gray-100 p-2">
        <Document
          file={RESUME_PDF_URL}
          onLoadSuccess={({ numPages: loadedPages }) =>
            setNumPages(loadedPages)
          }
          loading={
            <p className="p-8 text-sm text-gray-500 text-center">
              Loading resume…
            </p>
          }
          error={
            <div className="p-8 text-sm text-gray-600 text-center space-y-3">
              <p>Could not preview the PDF right now.</p>
              <a
                href={RESUME_PDF_URL}
                download
                className="inline-block px-4 py-2 rounded-lg bg-blue-600 text-white font-medium"
              >
                Download Resume.pdf
              </a>
            </div>
          }
        >
          {Array.from({ length: numPages }, (_, index) => (
            <Page
              key={`page_${index + 1}`}
              pageNumber={index + 1}
              width={550}
              renderTextLayer
              renderAnnotationLayer
              className="mb-2 shadow-sm"
            />
          ))}
        </Document>
      </div>
    </>
  );
};

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;
