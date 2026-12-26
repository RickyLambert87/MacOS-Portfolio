import { WindowControls } from "#components";
import ResumeSheet from "#components/ResumeSheet";
import { asset } from "#lib/asset";
import WindowWrapper from "#hoc/WindowWrapper";
import { Download, ExternalLink } from "lucide-react";

const RESUME_PDF_URL = asset("/files/resume.pdf");

const Resume = () => {
  return (
    <>
      <div className="window-header">
        <WindowControls target="resume" />
        <h2>Ricky Lambert &mdash; Curriculum Vitae</h2>
        <div
          className="flex items-center gap-2"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-gray-200 bg-white hover:bg-gray-100 text-xs font-medium text-gray-700 transition-colors"
            title="Open Printable PDF"
          >
            <ExternalLink className="size-3.5" />
            <span>Open PDF</span>
          </a>
          <a
            href={RESUME_PDF_URL}
            download="Ricky-Lambert-CV.pdf"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-900 hover:bg-gray-800 text-xs font-medium text-white transition-colors"
            title="Download CV PDF"
          >
            <Download className="size-3.5" />
            <span>Download</span>
          </a>
        </div>
      </div>
      <div className="max-h-[78vh] overflow-y-auto bg-[#e8eaed] p-5">
        <ResumeSheet />
      </div>
    </>
  );
};

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;
