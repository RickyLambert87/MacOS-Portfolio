import { CONTACT_EMAIL } from "#constants";
import { ArrowUpRight } from "lucide-react";

const SKILL_ROWS = [
  {
    label: "Frontend & UI",
    value:
      "React 19, Next.js 15 (App Router), TypeScript, JavaScript (ES6+), Vite, Tailwind CSS v4, shadcn/ui, GSAP, Accessibility (WCAG)",
  },
  {
    label: "Backend & Data",
    value:
      "Node.js, Express, tRPC, REST APIs, PostgreSQL, Supabase (RLS), Prisma, Drizzle ORM, Convex, MongoDB",
  },
  {
    label: "AI, Realtime & Media",
    value:
      "OpenAI API, Local AI (Ollama / LM Studio), Vapi Voice AI, Inngest, E2B Sandboxes, Liveblocks, Mux, Clerk, Stripe",
  },
  {
    label: "Security, Web3 & Tools",
    value:
      "Solidity, Hardhat, Ethers.js, AES-256 Encryption, SSRF & CSP Hardening, httpOnly Auth, Git, GitHub, Docker",
  },
];

const CV_PROJECTS = [
  {
    title: "Relay — Visual AI Workflow Automation Studio",
    stack:
      "TypeScript, Local Mac AI (Ollama / LM Studio), Cloud LLMs, AES-256 Vault, Signed Webhooks",
    links: [
      { label: "Live Preview", href: "https://rickylambert87.github.io/relay/" },
      { label: "GitHub", href: "https://github.com/RickyLambert87/relay" },
    ],
    bullets: [
      "Built a snap-to-grid visual workflow canvas connecting triggers, private loopback AI models (127.0.0.1), cloud providers (OpenAI, Anthropic, Gemini), clickable dynamic variable chips, Discord/Slack dispatch, and live per-node latency telemetry.",
      "Implemented write-only AES-256 encrypted credential storage and outbound SSRF protection blocking private and cloud-metadata IP ranges before requests leave the server.",
    ],
  },
  {
    title: "Gate 35 — Video Streaming Platform & Creator Studio",
    stack:
      "Next.js 15, React 19, TypeScript, tRPC, PostgreSQL (Neon + Drizzle ORM), Clerk, Mux, OpenAI",
    links: [
      { label: "Live Preview", href: "https://rickylambert87.github.io/gate35/" },
      { label: "GitHub", href: "https://github.com/RickyLambert87/gate35" },
    ],
    bullets: [
      "Architected a full-stack video-streaming platform featuring curated feeds, category discovery, live search, watch history, playlists, Mux playback with auto-generated captions, nested discussion comments, and mobile navigation down to 390px.",
      "Built a dedicated creator studio supporting direct Mux uploads, live encoding and subtitle status tracking, visibility controls, and AI-assisted title and thumbnail workflows.",
    ],
  },
  {
    title: "Parley — AI Voice Screening Interview Platform",
    stack: "Next.js 15, Supabase (RLS), Vapi Voice AI, OpenRouter, Stripe",
    links: [
      {
        label: "Live Preview",
        href: "https://rickylambert87.github.io/parley-voice-screening/",
      },
      {
        label: "GitHub",
        href: "https://github.com/RickyLambert87/parley-voice-screening",
      },
    ],
    bullets: [
      "Created a calm, audio-only first-round interview studio with an editable script desk, browser microphone checks, live captions, and automated 10-point candidate scorecards paired with full transcripts.",
      "Enforced tenant data isolation with Supabase Row-Level Security (RLS) policies alongside Stripe subscription billing.",
    ],
  },
  {
    title: "PATCHBAY — AI Web Application Builder & Sandbox Studio",
    stack:
      "Next.js 15, React 19, TypeScript, tRPC v11, PostgreSQL + Prisma, Clerk, Inngest, E2B",
    links: [
      {
        label: "Live Preview",
        href: "https://rickylambert87.github.io/patchboy-vibe-code/",
      },
      {
        label: "GitHub",
        href: "https://github.com/RickyLambert87/patchboy-vibe-code",
      },
    ],
    bullets: [
      "Refactored an AI code-generation studio to preserve iterative edits across isolated E2B Firecracker sandboxes, issue automatic credit refunds on failed runs, and provide live multi-viewport previews with zero-dependency .zip source export.",
      "Hardened platform security by patching Next.js/React frameworks, adding strict CSP headers, confining sandbox file paths, and blocking unsafe shell commands.",
    ],
  },
  {
    title: "Jot, Boutique Storefront & Interactive macOS / iOS Portfolio",
    stack:
      "Next.js 15, Convex, Liveblocks · React, Express, MongoDB, Stripe · Vite, Zustand, GSAP",
    links: [
      { label: "Jot Demo", href: "https://rickylambert87.github.io/jot/" },
      {
        label: "Storefront Repo",
        href: "https://github.com/RickyLambert87/boutique-storefront-template",
      },
      {
        label: "Portfolio Repo",
        href: "https://github.com/RickyLambert87/MacOS-Portfolio",
      },
    ],
    bullets: [
      "Jot: Real-time collaborative notes and rich-text document workspace with synced checklists, pastel cards, sidebar labels, and slide-out comments.",
      "Boutique Storefront: White-label e-commerce storefront and admin dashboard with httpOnly JWT refresh cookies, persistent basket, loyalty coupons, and server-verified Stripe Checkout.",
      "Interactive Portfolio: Dual-shell macOS desktop and iPhone iOS portfolio sharing one state layer, optimised with lazy loading and WebP assets.",
    ],
  },
];

const ResumeSheet = ({ compact = false }) => {
  return (
    <article
      className={`bg-white text-[#111827] ${
        compact
          ? "rounded-2xl border border-gray-200/80 shadow-sm p-5 space-y-6"
          : "max-w-[720px] mx-auto rounded-lg border border-gray-200 shadow-sm px-10 py-9 space-y-6"
      }`}
    >
      {/* Executive Header */}
      <header className="pb-4 border-b-2 border-[#111827] space-y-1.5">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h1
            className={`${
              compact ? "text-2xl" : "text-[26px]"
            } font-bold tracking-[0.04em] text-[#0f172a] leading-tight`}
          >
            RICKY LAMBERT
          </h1>
          <p className="text-xs font-medium text-gray-600">
            United Kingdom &middot; Open to Junior &amp; Remote Roles
          </p>
        </div>

        <p className="text-sm font-medium text-gray-700">
          Full-Stack Software Developer &mdash; React, Next.js, TypeScript &amp;
          Web3
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-blue-700 hover:underline font-medium"
          >
            {CONTACT_EMAIL}
          </a>
          <span className="text-gray-300" aria-hidden="true">
            &middot;
          </span>
          <a
            href="https://ricky-dev.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline font-medium"
          >
            ricky-dev.co.uk
          </a>
          <span className="text-gray-300" aria-hidden="true">
            &middot;
          </span>
          <a
            href="https://github.com/RickyLambert87"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline font-medium"
          >
            github.com/RickyLambert87
          </a>
          <span className="text-gray-300" aria-hidden="true">
            &middot;
          </span>
          <a
            href="https://www.linkedin.com/in/ricky-lambert"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline font-medium"
          >
            linkedin.com/in/ricky-lambert
          </a>
        </div>
      </header>

      {/* Profile */}
      <section className="space-y-2">
        <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0f172a] pb-1.5 border-b border-gray-200">
          Profile
        </h2>
        <p className="text-[13.5px] leading-relaxed text-gray-800">
          Self-directed Full-Stack Software Developer specialising in React 19,
          Next.js 15, TypeScript, and PostgreSQL, with practical experience
          shipping AI-powered web applications, real-time collaborative tools,
          and Solidity smart-contract prototypes. Focused on clean architecture,
          security-first backends, accessible UI craft, and responsive mobile
          design.
        </p>
      </section>

      {/* Technical Skills */}
      <section className="space-y-2.5">
        <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0f172a] pb-1.5 border-b border-gray-200">
          Technical Skills
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-[152px_1fr] gap-y-2 gap-x-4 text-[13px] leading-relaxed">
          {SKILL_ROWS.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="font-semibold text-[#111827]">{label}</dt>
              <dd className="text-gray-700 mb-1.5 sm:mb-0">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Selected Public Projects */}
      <section className="space-y-3">
        <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0f172a] pb-1.5 border-b border-gray-200">
          Selected Public Projects
        </h2>
        <div className="space-y-4">
          {CV_PROJECTS.map((project) => (
            <div key={project.title} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-[14.5px] font-bold text-[#0f172a] leading-snug">
                  {project.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {project.links.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      {item.label}
                      <ArrowUpRight className="size-3" />
                    </a>
                  ))}
                </div>
              </div>
              <p className="text-xs font-medium text-gray-500">
                {project.stack}
              </p>
              <ul className="space-y-1.5 pt-0.5">
                {project.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="relative pl-3.5 text-[13px] leading-relaxed text-gray-800 before:content-['•'] before:absolute before:left-0 before:text-gray-400 before:font-bold"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-2">
        <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0f172a] pb-1.5 border-b border-gray-200">
          Education &amp; Independent Engineering
        </h2>
        <div className="space-y-1">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
            <h3 className="text-[14px] font-bold text-[#0f172a]">
              Self-Directed Software Engineering &mdash; Full-Stack Web, AI
              Systems &amp; Web3
            </h3>
            <span className="text-xs font-medium text-gray-500">
              United Kingdom
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-gray-700">
            Documentation-driven, project-based engineering curriculum focused
            on shipping end-to-end applications from scratch&mdash;covering
            modern React/Next.js architecture, relational databases,
            smart-contract testing (Solidity / Hardhat), security hardening, and
            WCAG-accessible responsive design.
          </p>
        </div>
      </section>
    </article>
  );
};

export default ResumeSheet;
