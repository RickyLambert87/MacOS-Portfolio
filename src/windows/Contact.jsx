import { useState } from "react";
import { WindowControls } from "#components";
import { CONTACT_EMAIL, GITHUB_HANDLE, GITHUB_URL } from "#constants";
import { asset } from "#lib/asset";
import WindowWrapper from "#hoc/WindowWrapper";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";

const TOPICS = ["Job Opportunity", "Project Collaboration", "Say Hello"];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `${topic} — Portfolio Enquiry`
  )}${message.trim() ? `&body=${encodeURIComponent(message.trim())}` : ""}`;

  return (
    <>
      <div className="window-header">
        <WindowControls target="contact" />
        <h2>Contact</h2>
        <span className="w-12" aria-hidden="true" />
      </div>

      <div className="bg-[#f8fafc] max-h-[76vh] overflow-y-auto">
        {/* Executive Profile Header */}
        <div className="bg-gradient-to-br from-[#0f172a] via-[#131d35] to-[#111827] px-6 py-5 text-white flex items-center gap-4">
          <div className="relative shrink-0">
            <img
              src={asset("/images/me.webp")}
              alt="Ricky Lambert"
              className="size-16 rounded-2xl object-cover ring-2 ring-white/20 shadow-lg"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -right-1 size-3.5 rounded-full bg-emerald-400 ring-2 ring-[#0f172a]"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold tracking-tight text-white">
                Ricky Lambert
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
                Available
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Full-Stack Software Developer &middot; React, Next.js &amp; Web3
            </p>
            <p className="inline-flex items-center gap-1 text-[11px] text-slate-400 mt-1">
              <MapPin className="size-3" />
              United Kingdom
            </p>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* Primary Channels: Email + GitHub */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Direct Email Card */}
            <div className="rounded-xl bg-white border border-gray-200/90 p-4 shadow-xs flex flex-col justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="size-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Mail className="size-4" />
                  </span>
                  <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                    Direct Email
                  </span>
                </div>
                <p className="text-sm font-semibold text-gray-900 pt-1 break-all">
                  {CONTACT_EMAIL}
                </p>
                <p className="text-xs text-gray-500">
                  Best way to reach me for roles or projects.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#007AFF] hover:bg-[#006be0] text-white text-xs font-semibold transition-colors"
                >
                  <Mail className="size-3.5" />
                  Email Me
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-semibold text-gray-700 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-[#18181b] hover:bg-[#222227] border border-white/10 p-4 shadow-xs text-white flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="size-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.163 6.838 9.488.5.087.687-.213.687-.476 0-.237-.012-1.025-.012-1.862-2.513.462-3.163-.613-3.363-1.175-.112-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.012-.662.787-.013 1.35.725 1.537 1.025.9 1.512 2.338 1.087 2.913.825.087-.65.35-1.088.637-1.338-2.225-.25-4.55-1.112-4.55-4.937 0-1.088.388-1.988 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .838-.262 2.75 1.025a9.28 9.28 0 0 1 2.5-.337c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.688 0 3.837-2.337 4.687-4.562 4.937.362.313.675.913.675 1.85 0 1.338-.013 2.413-.013 2.75 0 .263.188.575.688.475A10.013 10.013 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
                    </svg>
                  </span>
                  <ArrowUpRight className="size-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-sm font-semibold text-white pt-1">
                  {GITHUB_HANDLE}
                </p>
                <p className="text-xs text-zinc-400">
                  Source code, 7 public apps &amp; 4 playable games.
                </p>
              </div>
              <span className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 group-hover:bg-white/16 text-xs font-semibold text-white transition-colors">
                View GitHub Profile
              </span>
            </a>
          </div>

          {/* Quick Mail Composer */}
          <div className="rounded-xl bg-white border border-gray-200/90 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs font-semibold text-gray-900">
                Quick Message
              </p>
              <div className="flex items-center gap-1.5 flex-wrap">
                {TOPICS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer transition-colors ${
                      topic === item
                        ? "bg-gray-900 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={2}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write a quick note and launch it straight in your mail app…"
              aria-label="Message note"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-800 placeholder:text-gray-400 outline-none focus:border-blue-500 focus:bg-white resize-none transition-colors"
            />

            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] text-gray-400">
                Opens in your default Mail app pre-addressed to {CONTACT_EMAIL}
              </p>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold shrink-0 transition-colors"
              >
                <Send className="size-3.5" />
                Open in Mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
