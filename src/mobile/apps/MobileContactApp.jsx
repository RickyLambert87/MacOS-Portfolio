import { useState } from "react";
import { CONTACT_EMAIL, socials } from "#constants";
import { asset } from "#lib/asset";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const MobileContactApp = ({ onGoHome }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <IOSAppSheet title="Contact" onBack={onGoHome} onGoHome={onGoHome}>
      <div className="p-4 space-y-5 pb-6">
        {/* iOS Contact Card Header */}
        <section className="pt-2 text-center space-y-2.5">
          <img
            src={asset("/images/me.webp")}
            alt="Ricky"
            className="size-24 mx-auto rounded-full object-cover border-4 border-white shadow-md"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ricky</h2>
            <p className="text-sm text-gray-500">
              Got an idea or want to talk tech? Let&apos;s connect.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="min-h-[48px] rounded-2xl bg-[#007AFF] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
            >
              <Mail className="size-4" />
              Email Me
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[48px] rounded-2xl bg-white border border-gray-200 text-gray-900 text-sm font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-4 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="size-4 text-[#007AFF]" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </section>

        {/* Grouped iOS Email Field */}
        <section className="rounded-2xl bg-white px-4 py-3.5 shadow-sm border border-gray-200/70">
          <p className="text-xs font-medium text-gray-500">email</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[15px] font-medium text-[#007AFF] block mt-0.5 break-all"
          >
            {CONTACT_EMAIL}
          </a>
        </section>

        {/* 2x2 Colour Social Tiles */}
        <section className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 px-1">
            Socials &amp; Profiles
          </h3>
          <ul className="grid grid-cols-2 gap-3">
            {socials.map(({ id, bg, link, icon, text }) => (
              <li
                key={id}
                style={{ backgroundColor: bg }}
                className="rounded-2xl shadow-sm active:scale-[0.97] transition-transform"
              >
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 flex flex-col justify-between min-h-[104px] text-white"
                >
                  <div className="flex items-center justify-between">
                    <img src={icon} alt="" className="size-6" />
                    <ExternalLink className="size-4 opacity-80" />
                  </div>
                  <p className="font-semibold text-[15px]">{text}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </IOSAppSheet>
  );
};

export default MobileContactApp;
