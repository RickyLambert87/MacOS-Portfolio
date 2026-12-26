import ResumeSheet from "#components/ResumeSheet";
import { asset } from "#lib/asset";
import { Download, ExternalLink } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const RESUME_PDF_URL = asset("/files/resume.pdf");

const MobileResumeApp = ({ onGoHome }) => {
  return (
    <IOSAppSheet
      title="Curriculum Vitae"
      onBack={onGoHome}
      onGoHome={onGoHome}
      rightAction={
        <a
          href={RESUME_PDF_URL}
          download="Ricky-Lambert-CV.pdf"
          aria-label="Download CV PDF"
          className="min-h-[44px] px-2 inline-flex items-center gap-1 text-sm font-semibold text-[#007AFF] active:opacity-60"
        >
          <Download className="size-4" />
          <span>PDF</span>
        </a>
      }
    >
      <div className="p-3.5 pb-6 space-y-3.5">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={RESUME_PDF_URL}
            download="Ricky-Lambert-CV.pdf"
            className="min-h-[44px] rounded-xl bg-[#007AFF] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform"
          >
            <Download className="size-4" />
            Download PDF
          </a>
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] rounded-xl bg-white border border-gray-200 text-gray-800 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform"
          >
            <ExternalLink className="size-4 text-[#007AFF]" />
            Open Print PDF
          </a>
        </div>

        <ResumeSheet compact />
      </div>
    </IOSAppSheet>
  );
};

export default MobileResumeApp;
