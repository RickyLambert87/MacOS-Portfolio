import { useState } from "react";
import { WindowControls } from "#components";
import { CONTACT_EMAIL, socials } from "#constants";
import { asset } from "#lib/asset";
import WindowWrapper from "#hoc/WindowWrapper";
import { Check, Copy, Mail } from "lucide-react";

const Contact = () => {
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
    <>
      <div className="window-header">
        <WindowControls target="contact" />
        <h2>Contact Me</h2>
      </div>
      <div className="p-5 space-y-5">
        <div className="flex items-center gap-4">
          <img
            src={asset("/images/me.webp")}
            alt="Ricky"
            className="size-20 rounded-full object-cover"
          />
          <div>
            <h3>Let&apos;s Connect</h3>
            <p className="text-sm text-gray-600 mt-1">
              Got an idea? A bug to squash? Or just want to talk tech? I&apos;m
              in.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-medium text-gray-800 transition-colors"
          >
            <Mail className="size-4" />
            {CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 text-xs font-medium text-gray-700 cursor-pointer transition-colors"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                Copy email
              </>
            )}
          </button>
        </div>

        <ul>
          {socials.map(({ id, bg, link, icon, text }) => (
            <li key={id} style={{ backgroundColor: bg }}>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                title={text}
              >
                <img src={icon} alt={text} className="size-5" />
                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
