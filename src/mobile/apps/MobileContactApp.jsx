import { useState } from "react";
import { CONTACT_EMAIL, GITHUB_HANDLE, GITHUB_URL } from "#constants";
import { asset } from "#lib/asset";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import IOSAppSheet from "../IOSAppSheet";

const TOPICS = ["Job Opportunity", "Project Enquiry", "Say Hello"];

const MobileContactApp = ({ onGoHome }) => {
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
    <IOSAppSheet title="Contact" onBack={onGoHome} onGoHome={onGoHome}>
      <div className="p-4 space-y-4 pb-6">
        {/* Sleek Executive iOS Contact Card */}
        <section className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#131d35] to-[#111827] p-5 text-white text-center space-y-3 shadow-md">
          <div className="relative inline-block">
            <img
              src={asset("/images/me.webp")}
              alt="Ricky Lambert"
              className="size-20 mx-auto rounded-2xl object-cover ring-2 ring-white/25 shadow-lg"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -right-1 size-4 rounded-full bg-emerald-400 ring-2 ring-[#0f172a]"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight">Ricky Lambert</h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Full-Stack Software Developer
            </p>
            <p className="inline-flex items-center gap-1 text-[11px] text-slate-400 mt-1.5">
              <MapPin className="size-3" />
              United Kingdom &middot; Open to Opportunities
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="min-h-[44px] rounded-2xl bg-[#007AFF] text-white text-sm font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform"
            >
              <Mail className="size-4" />
              Email Me
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[44px] rounded-2xl bg-white/12 border border-white/18 text-white text-sm font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-4 text-emerald-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </section>

        {/* Direct Contact Channels (Email + GitHub only) */}
        <section className="rounded-2xl bg-white shadow-sm border border-gray-200/80 overflow-hidden divide-y divide-gray-100">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="min-h-[62px] px-4 py-3 flex items-center gap-3.5 active:bg-gray-50 transition-colors"
          >
            <span className="size-10 rounded-xl bg-blue-50 text-[#007AFF] flex items-center justify-center shrink-0">
              <Mail className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-gray-500">Email</p>
              <p className="text-[15px] font-semibold text-gray-900 truncate">
                {CONTACT_EMAIL}
              </p>
            </div>
            <ArrowUpRight className="size-4 text-gray-400 shrink-0" />
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[62px] px-4 py-3 flex items-center gap-3.5 active:bg-gray-50 transition-colors"
          >
            <span className="size-10 rounded-xl bg-[#18181b] flex items-center justify-center shrink-0">
              <img src={asset("/icons/github.svg")} alt="" className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-gray-500">GitHub</p>
              <p className="text-[15px] font-semibold text-gray-900 truncate">
                {GITHUB_HANDLE}
              </p>
            </div>
            <ArrowUpRight className="size-4 text-gray-400 shrink-0" />
          </a>
        </section>

        {/* Quick Mail Composer */}
        <section className="rounded-2xl bg-white p-4 shadow-sm border border-gray-200/80 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Quick Message
          </p>

          <div className="flex flex-wrap gap-1.5">
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`min-h-[34px] px-3 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                  topic === item
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write a quick note to open straight in your Mail app…"
            aria-label="Quick message note"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#007AFF] focus:bg-white resize-none"
          />

          <a
            href={mailtoHref}
            className="w-full min-h-[46px] rounded-xl bg-gray-900 text-white text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <Send className="size-4" />
            Open in Mail
          </a>
        </section>
      </div>
    </IOSAppSheet>
  );
};

export default MobileContactApp;
