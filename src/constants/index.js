import { resolveAssetTree } from "#lib/asset";

const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 2,
    name: "Games",
    type: "games",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio",
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "games",
    name: "Games",
    icon: "games-app.svg",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles",
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery",
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact",
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills",
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive",
    icon: "trash.webp",
    canOpen: true,
  },
];

const blogPosts = [
  {
    id: 1,
    date: "May 2023",
    stage: "First Steps",
    shortTitle: "Living Life On The Veg",
    title: "Living Life On The Veg — My Very First Website",
    summary:
      "Where it all started: my debut HTML and CSS site focused on growing fresh herbs and veg on a budget, learning layouts and styling from scratch.",
    tech: ["HTML5", "CSS3", "Responsive Design"],
    image: "/images/veg.webp",
    link: "https://techsavey2024.github.io/Living-Life-On-The-Veg/",
    repo: "https://github.com/TechsAvey2024/Living-Life-On-The-Veg",
    cta: "View Live Site",
  },
  {
    id: 2,
    date: "Sep 2023",
    stage: "First JS Game",
    shortTitle: "Yahtzee.js",
    title: "Yahtzee.js — Built for My Grandmother",
    summary:
      "My first real interactive JavaScript project: a complete 13-round Yahtzee dice game built as a tribute to my Grandmother's favourite game.",
    tech: ["JavaScript", "HTML5", "CSS3", "Game Logic"],
    image: "/images/yahtzee.webp",
    link: "https://techsavey2024.github.io/Yahtzee-js/",
    repo: "https://github.com/TechsAvey2024/Yahtzee-js",
    cta: "Play Yahtzee Live",
  },
  {
    id: 3,
    date: "Apr 2024",
    stage: "First Backend",
    shortTitle: "Infinite Horizons",
    title: "Infinite Horizons — Full-Stack Node & Express Blog",
    summary:
      "Stepped into server-side engineering by building a CRUD blog web app with Node.js, Express routing, and dynamic EJS templates.",
    tech: ["Node.js", "Express", "EJS", "REST"],
    image: "/images/blog1.png",
    link: "https://techsavey2024.github.io/infinite-horizons/",
    repo: "https://github.com/TechsAvey2024/infinite-horizons",
    cta: "View Live",
  },
  {
    id: 4,
    date: "Jul 2024",
    stage: "Game AI",
    shortTitle: "Chess AI",
    title: "Chess.js — Playable Minimax Chess Engine",
    summary:
      "Dived into algorithms by coding a JavaScript Chess AI powered by Minimax search, Alpha-Beta pruning, and piece-square evaluation tables.",
    tech: ["JavaScript", "Minimax AI", "chess.js", "Alpha-Beta Pruning"],
    image: "/images/projects/journey-chess.webp",
    link: "https://techsavey2024.github.io/Chess.js/",
    repo: "https://github.com/TechsAvey2024/Chess.js",
    cta: "Play Chess AI",
  },
  {
    id: 5,
    date: "Jul 2024",
    stage: "Arcade JS",
    shortTitle: "Snake.js",
    title: "Snake.js — Retro Browser Arcade Game",
    summary:
      "A snappy vanilla-JavaScript remake of classic Snake to practise game loops, keyboard controls, collision detection, and live scoring.",
    tech: ["JavaScript", "Canvas / DOM", "CSS3"],
    image: "/images/projects/journey-snake.webp",
    link: "https://techsavey2024.github.io/Snake-js/",
    repo: "https://github.com/TechsAvey2024/Snake-js",
    cta: "Play Snake",
  },
  {
    id: 6,
    date: "Jul 2024",
    stage: "Browser Game",
    shortTitle: "Av-a-Card-Go",
    title: "Av-a-Card-Go — Interactive Memory Pairs Game",
    summary:
      "Built a playful card-matching Pairs game in JavaScript to sharpen state tracking, deck shuffling, and snappy interactive animations.",
    tech: ["JavaScript", "DOM State", "CSS3"],
    image: "/images/projects/journey-pairs.webp",
    link: "https://techsavey2024.github.io/Av-a-card-go/",
    repo: "https://github.com/TechsAvey2024/Av-a-card-go",
    cta: "Play Pairs",
  },
  {
    id: 7,
    date: "Jul 2024",
    stage: "Early Web",
    shortTitle: "Safe Hands & 2024",
    title: "Safe Hands Security & My 2024 Portfolio",
    summary:
      "Built an early business website for Safe Hands Security & Supplies alongside my first personal developer portfolio.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "/images/projects/journey-safehands.webp",
    link: "https://techsavey2024.github.io/SafeHands-Ltd/",
    repo: "https://github.com/TechsAvey2024/SafeHands-Ltd",
    cta: "View Live Site",
  },
  {
    id: 8,
    date: "Jan 2025",
    stage: "Responsive & 3D",
    shortTitle: "Love Running & 3D",
    title: "Love Running & Next.js 3D Portfolio (2025)",
    summary:
      "Sharpened mobile-first responsive CSS with Love Running before stepping into Next.js 14 and interactive 3D web design in Portfolio 2025.",
    tech: ["Next.js 14", "React 18", "HTML5", "CSS3"],
    image: "/images/projects/journey-loverunning.webp",
    link: "https://rickylambert87.github.io/Love-Running/",
    repo: "https://github.com/RickyLambert87/Portfolio2025",
    cta: "View Live Site",
  },
  {
    id: 9,
    date: "2025",
    stage: "Full-Stack Commerce",
    shortTitle: "Boutique Storefront",
    title: "Boutique Storefront Template — White-Label eCommerce",
    summary:
      "Engineered a reusable storefront and /secret-dashboard with httpOnly JWT refresh auth, MongoDB baskets, Cloudinary uploads, and Stripe Checkout.",
    tech: ["React", "Express", "MongoDB", "Stripe", "Cloudinary"],
    image: "/images/projects/boutique-hero.webp",
    link: "https://github.com/RickyLambert87/boutique-storefront-template",
    repo: "https://github.com/RickyLambert87/boutique-storefront-template",
    cta: "View on GitHub",
  },
  {
    id: 10,
    date: "2026",
    stage: "Realtime Collab",
    shortTitle: "Jot",
    title: "Jot — Real-Time Collaborative Notes & Documents",
    summary:
      "Blended the warmth of sticky-note boards with live multi-user rich-text editing, synced checklists, pastel paper tints, and slide-out comments.",
    tech: ["Next.js 15", "React 19", "Convex", "Liveblocks", "Clerk"],
    image: "/images/projects/jot-home.webp",
    link: "https://rickylambert87.github.io/jot/",
    repo: "https://github.com/RickyLambert87/jot",
    cta: "Try Jot Live",
  },
  {
    id: 11,
    date: "2026",
    stage: "Voice AI & RLS",
    shortTitle: "Parley",
    title: "Parley — Calm AI Voice Screening Interviews",
    summary:
      "Designed an audio-only candidate interview studio with a scriptwriter desk, live captions, 10-point scorecards, Supabase RLS, and Stripe.",
    tech: ["Next.js 15", "Supabase RLS", "Vapi AI", "OpenRouter", "Stripe"],
    image: "/images/projects/parley-overview.webp",
    link: "https://rickylambert87.github.io/parley-voice-screening/",
    repo: "https://github.com/RickyLambert87/parley-voice-screening",
    cta: "Try Parley Live",
  },
  {
    id: 12,
    date: "2026",
    stage: "Streaming & Studio",
    shortTitle: "Gate 35",
    title: "Gate 35 — 35mm Video Streaming & Creator Studio",
    summary:
      "Built an independent cinema video platform and Creator Studio with Mux playback, auto-captions, nested comments, and Neon PostgreSQL.",
    tech: ["Next.js 15", "tRPC", "Neon Postgres", "Drizzle", "Mux"],
    image: "/images/projects/gate35-home.webp",
    link: "https://rickylambert87.github.io/gate35/",
    repo: "https://github.com/RickyLambert87/gate35",
    cta: "Try Gate 35 Live",
  },
  {
    id: 13,
    date: "2026",
    stage: "AI Sandboxes",
    shortTitle: "PATCHBAY",
    title: "PATCHBAY — AI Web-App Builder in E2B Sandboxes",
    summary:
      "Refactored a synth-deck AI coding studio with persistent E2B microVM edits, automatic credit refunds, strict CSP hardening, and .zip export.",
    tech: ["Next.js 15", "tRPC v11", "Prisma", "Inngest", "E2B"],
    image: "/images/projects/patchbay-deck.webp",
    link: "https://rickylambert87.github.io/patchboy-vibe-code/",
    repo: "https://github.com/RickyLambert87/patchboy-vibe-code",
    cta: "Try PATCHBAY Live",
  },
  {
    id: 14,
    date: "2026",
    stage: "Local AI & Security",
    shortTitle: "Relay",
    title: "Relay — Visual AI Workflow Automation Studio",
    summary:
      "Built a Nocturne Console workflow canvas connecting Local Mac AI (Ollama / LM Studio), cloud models, write-only AES-256 vaults, and live VU telemetry.",
    tech: ["TypeScript", "Local Mac AI", "AES-256 Vault", "Webhooks"],
    image: "/images/projects/relay-desk.webp",
    link: "https://rickylambert87.github.io/relay/",
    repo: "https://github.com/RickyLambert87/relay",
    cta: "Try Relay Live",
  },
  {
    id: 15,
    date: "2026",
    stage: "Hybrid AI IDE",
    shortTitle: "H-IDE",
    title: "H-IDE — Calm Browser-Based Hybrid AI Code Editor",
    summary:
      "Built a hybrid AI IDE steering local Mac models (LM Studio & Ollama) and cloud AI in one workspace with CodeMirror, WebContainer preview, and xterm.js.",
    tech: ["Next.js 16", "React 19", "Convex", "WebContainer", "Local Mac AI"],
    image: "/images/projects/hide-dashboard.webp",
    link: "https://rickylambert87.github.io/H-IDE/",
    repo: "https://github.com/RickyLambert87/H-IDE",
    cta: "Try H-IDE Live",
  },
  {
    id: 16,
    date: "Present",
    stage: "OS Craft",
    shortTitle: "macOS & iOS OS",
    title: "Interactive macOS Desktop & iPhone (iOS) Portfolio",
    summary:
      "This dual-shell portfolio tying my entire journey together — draggable macOS desktop, native iPhone layout, playable Games, and executive CV.",
    tech: ["React 19", "Vite", "Tailwind CSS 4", "Zustand", "GSAP"],
    image: "/images/projects/portfolio-preview.webp",
    link: "https://github.com/RickyLambert87/MacOS-Portfolio",
    repo: "https://github.com/RickyLambert87/MacOS-Portfolio",
    cta: "View Source",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React 19", "Next.js 16", "TypeScript", "Vite"],
  },
  {
    category: "Styling & UI",
    items: ["Tailwind CSS", "shadcn/ui", "GSAP", "Sass"],
  },
  {
    category: "Backend & API",
    items: ["Node.js", "Express", "tRPC", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Supabase", "Prisma", "Drizzle", "Convex", "MongoDB"],
  },
  {
    category: "AI & Services",
    items: ["OpenAI", "Vapi", "Inngest", "E2B", "Stripe", "Clerk", "Mux"],
  },
  {
    category: "Web3 & Tools",
    items: ["Solidity", "Hardhat", "Git", "GitHub", "Docker"],
  },
];

const CONTACT_EMAIL = "manlikelam7@gmail.com";
const GITHUB_URL = "https://github.com/RickyLambert87";
const GITHUB_HANDLE = "@RickyLambert87";
const PORTFOLIO_URL = "https://rickylambert87.github.io/MacOS-Portfolio/";

const socials = [
  {
    id: 1,
    text: "GitHub",
    handle: "github.com/RickyLambert87",
    description: "Public repositories, source code & live previews",
    icon: "/icons/github.svg",
    bg: "#18181b",
    link: GITHUB_URL,
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favourites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/me.webp",
    title: "Ricky Portrait",
  },
  {
    id: 2,
    img: "/images/me5.webp",
    title: "By the Lake",
  },
  {
    id: 3,
    img: "/images/me6.webp",
    title: "Out & About",
  },
  {
    id: 4,
    img: "/images/me2.webp",
    title: "Spontaneous Moment",
  },
  {
    id: 5,
    img: "/images/me3.webp",
    title: "Island Adventures",
  },
];

const resolvedNavIcons = resolveAssetTree(navIcons);
const resolvedBlogPosts = resolveAssetTree(blogPosts);
const resolvedSocials = resolveAssetTree(socials);
const resolvedPhotosLinks = resolveAssetTree(photosLinks);
const resolvedGallery = resolveAssetTree(gallery);

export {
  navLinks,
  resolvedNavIcons as navIcons,
  dockApps,
  resolvedBlogPosts as blogPosts,
  techStack,
  resolvedSocials as socials,
  resolvedPhotosLinks as photosLinks,
  resolvedGallery as gallery,
  CONTACT_EMAIL,
  GITHUB_URL,
  GITHUB_HANDLE,
  PORTFOLIO_URL,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 0 — H-IDE
    {
      id: 100,
      name: "H-IDE",
      tagline: "Hybrid Local & Cloud AI Code Editor",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "H-IDE Overview.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Calm, Hybrid Browser-Based AI Code Editor (Local Mac + Cloud)",
          image: "/images/projects/hide-dashboard.webp",
          description: [
            "H-IDE is a calm, hybrid browser-based AI code editor that steers both zero-cost local Mac AI models (LM Studio & Ollama over 127.0.0.1) and cloud providers (Gemini, OpenRouter, OpenAI, Claude) from one unified workspace.",
            "Features ghost-text inline autocomplete, Cmd+K Quick Edit with documentation URL scraping, an Inngest AgentKit coding assistant, a theme-aware CodeMirror editor (Dark & Light), in-browser WebContainer preview & xterm.js terminal, and direct GitHub import/export.",
            "Built with Next.js 16, React 19, TypeScript, Convex real-time database, CodeMirror, WebContainer, xterm.js, and Inngest AgentKit.",
          ],
        },
        {
          id: 2,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://rickylambert87.github.io/H-IDE/",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/H-IDE",
        },
        {
          id: 4,
          name: "Home Dashboard.webp",
          icon: "/images/projects/hide-dashboard.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/hide-dashboard.webp",
        },
        {
          id: 5,
          name: "IDE Workspace.webp",
          icon: "/images/projects/hide-workspace.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/hide-workspace.webp",
        },
        {
          id: 6,
          name: "Mobile View.webp",
          icon: "/images/projects/hide-mobile.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/hide-mobile.webp",
        },
      ],
    },

    // ▶ Project 1 — Relay
    {
      id: 101,
      name: "Relay",
      tagline: "AI Workflow Automation Studio",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Relay Overview.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Visual Workflow Automation Studio (Nocturne Console)",
          image: "/images/projects/relay-desk.webp",
          description: [
            "Relay is a visual workflow automation studio designed around a hardware-inspired Nocturne Console interface with interactive snap-to-grid node routing and live VU signal telemetry.",
            "Supports private Local Mac AI (Ollama and LM Studio over 127.0.0.1) alongside cloud AI providers (OpenAI, Anthropic, Gemini), clickable {{variable}} chips, signed webhooks, Discord, and Slack dispatch.",
            "Security-first backend featuring write-only AES-256 encrypted credential storage and built-in SSRF protection that blocks outbound requests to private or metadata IP ranges.",
          ],
        },
        {
          id: 2,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://rickylambert87.github.io/relay/",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/relay",
        },
        {
          id: 4,
          name: "Signal Desk.webp",
          icon: "/images/projects/relay-desk.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/relay-desk.webp",
        },
        {
          id: 5,
          name: "Encrypted Vault.webp",
          icon: "/images/projects/relay-vault.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/relay-vault.webp",
        },
      ],
    },

    // ▶ Project 2 — Gate 35
    {
      id: 102,
      name: "Gate 35",
      tagline: "35mm Video Streaming & Studio",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Gate 35 Overview.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Independent Video-Streaming Platform & Creator Editing Bay",
          image: "/images/projects/gate35-home.webp",
          description: [
            "Gate 35 is a full-stack video-streaming platform and creator editing bay styled as a warm 35mm cinema screening room.",
            "Features curated screening feeds, 14 categories, live search, watch history, playlists, Mux video playback with auto-captions, nested comments, and a full creator Studio for uploads and AI-assisted metadata.",
            "Built with Next.js 15, React 19, TypeScript, tRPC, PostgreSQL (Neon + Drizzle ORM), Clerk, Mux, UploadThing, Upstash, and OpenAI.",
          ],
        },
        {
          id: 2,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://rickylambert87.github.io/gate35/",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/gate35",
        },
        {
          id: 4,
          name: "Screening Room.webp",
          icon: "/images/projects/gate35-home.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/gate35-home.webp",
        },
        {
          id: 5,
          name: "Creator Studio.webp",
          icon: "/images/projects/gate35-studio.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/gate35-studio.webp",
        },
      ],
    },

    // ▶ Project 3 — Parley
    {
      id: 103,
      name: "Parley",
      tagline: "AI Voice Screening Interviews",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Parley Overview.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Calm, Human-First AI Voice Screening Studio",
          image: "/images/projects/parley-overview.webp",
          description: [
            "Parley runs calm, audio-only first-round job interviews in a warm sunlit browser studio so candidates feel at ease while hiring teams receive structured 10-point scorecards and full transcripts.",
            "Includes a Scriptwriter's Split Desk to refine AI-drafted interview questions, a low-anxiety Daylight Voice Room with microphone checks and live captions, and editorial candidate review sheets.",
            "Built with Next.js 15, Supabase Row-Level Security (RLS), Vapi voice AI, OpenRouter, and Stripe billing.",
          ],
        },
        {
          id: 2,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://rickylambert87.github.io/parley-voice-screening/",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/parley-voice-screening",
        },
        {
          id: 4,
          name: "Overview Studio.webp",
          icon: "/images/projects/parley-overview.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/parley-overview.webp",
        },
        {
          id: 5,
          name: "Daylight Room.webp",
          icon: "/images/projects/parley-room.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/parley-room.webp",
        },
      ],
    },

    // ▶ Project 4 — Jot
    {
      id: 104,
      name: "Jot",
      tagline: "Real-Time Collaborative Notes",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Jot Overview.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Simple, Warm Notes & Real-Time Collaborative Documents",
          image: "/images/projects/jot-home.webp",
          description: [
            "Jot blends the effortless warmth of quick sticky-note boards with a full real-time collaborative rich-text editor — zero clutter.",
            "Features a Quick Capture bar, live checklists synced between cards and documents, six soft pastel paper tints, pinned notes, sidebar labels, Masonry Grid and Compact List views, and slide-out comments.",
            "Built with Next.js 15, React 19, TypeScript, Convex, Clerk authentication, and Liveblocks real-time collaboration.",
          ],
        },
        {
          id: 2,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://rickylambert87.github.io/jot/",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/jot",
        },
        {
          id: 4,
          name: "Notes Board.webp",
          icon: "/images/projects/jot-home.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/jot-home.webp",
        },
        {
          id: 5,
          name: "Live Editor.webp",
          icon: "/images/projects/jot-editor.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/jot-editor.webp",
        },
      ],
    },

    // ▶ Project 5 — PATCHBAY
    {
      id: 105,
      name: "PATCHBAY",
      tagline: "AI Web-App Builder Studio",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "PATCHBAY Overview.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Describe an App in Plain English, Build Live in Sandboxes",
          image: "/images/projects/patchbay-deck.webp",
          description: [
            "PATCHBAY is a synth-deck AI web-app studio where you describe an application in plain English and an AI coding agent builds and iteratively edits a live Next.js app inside an isolated E2B Firecracker sandbox.",
            "Rebuilt with iterative file persistence across follow-up prompts, automatic credit refunds on failed runs, a split-pane Studio Console with 1440/768/390 viewport switches, a Code Explorer, and one-click .zip export.",
            "Built with Next.js 15, React 19, TypeScript, tRPC v11, PostgreSQL + Prisma, Clerk, Inngest Agent Kit, OpenAI, and E2B.",
          ],
        },
        {
          id: 2,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://rickylambert87.github.io/patchboy-vibe-code/",
        },
        {
          id: 3,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/patchboy-vibe-code",
        },
        {
          id: 4,
          name: "01 Deck Console.webp",
          icon: "/images/projects/patchbay-deck.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/patchbay-deck.webp",
        },
        {
          id: 5,
          name: "02 Live Studio.webp",
          icon: "/images/projects/patchbay-studio.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/patchbay-studio.webp",
        },
      ],
    },

    // ▶ Project 6 — Boutique Storefront Template
    {
      id: 106,
      name: "Boutique Storefront",
      tagline: "White-Label eCommerce Template",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Boutique Storefront.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Boutique Storefront Template — White-Label Full-Stack eCommerce",
          image: "/images/projects/boutique-hero.webp",
          description: [
            "A reusable, client-ready white-label e-commerce storefront (shipping with the Little Sprouts & Co botanical demo) where shop owners can customise their name, logo, 5 curated colour themes, categories, products, currency, and policies directly from /secret-dashboard — with zero code edits.",
            "Includes httpOnly cookie authentication with hashed refresh tokens stored in MongoDB, persistent shopping basket, expiry-checked loyalty coupons, and server-verified Stripe Checkout with webhook handling.",
            "Built with React 18, Vite, Tailwind CSS, Node.js, Express, MongoDB, Cloudinary, and Stripe.",
          ],
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/boutique-storefront-template",
        },
        {
          id: 3,
          name: "Desktop Hero.webp",
          icon: "/images/projects/boutique-hero.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/boutique-hero.webp",
        },
        {
          id: 4,
          name: "Categories View.webp",
          icon: "/images/projects/boutique-categories.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/boutique-categories.webp",
        },
        {
          id: 5,
          name: "Mobile Home.webp",
          icon: "/images/projects/boutique-mobile.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/boutique-mobile.webp",
        },
      ],
    },
  ],
};

const GAMES_LOCATION = {
  id: 5,
  type: "games",
  name: "Games",
  icon: "/icons/gamepad.svg",
  kind: "folder",
  children: [
    {
      id: 201,
      name: "Chess AI",
      tagline: "Playable Minimax Chess Engine",
      icon: "/images/games-app.svg",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Play Chess AI",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/Chess.js/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/Chess.js",
        },
        {
          id: 3,
          name: "About Chess.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "JavaScript Chess AI with Minimax & Alpha-Beta Pruning",
          image: "/images/projects/journey-chess.webp",
          description: [
            "A browser-playable Chess AI built in JavaScript using chess.js for game rules and chessboard.js for the interactive board UI.",
            "Implements the Minimax search algorithm optimised with Alpha-Beta pruning and piece-square evaluation tables to calculate smart responses and track live board advantage.",
          ],
        },
        {
          id: 4,
          name: "Chess Preview.webp",
          icon: "/images/projects/journey-chess.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/journey-chess.webp",
        },
      ],
    },
    {
      id: 202,
      name: "Yahtzee.js",
      tagline: "Classic 13-Round Dice Game",
      icon: "/images/games-app.svg",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Play Yahtzee",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/Yahtzee-js/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/Yahtzee-js",
        },
        {
          id: 3,
          name: "About Yahtzee.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Built for My Grandmother — HTML, CSS & JavaScript",
          image: "/images/yahtzee.webp",
          description: [
            "Built as a tribute to my Grandmother's favourite dice game — my first real interactive JavaScript game project.",
            "Features full 13-round Yahtzee scoring rules, hold/re-roll mechanics across three rolls per turn, and automatic category score calculation straight in the browser.",
          ],
        },
        {
          id: 4,
          name: "Yahtzee Preview.webp",
          icon: "/images/yahtzee.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/yahtzee.webp",
        },
      ],
    },
    {
      id: 203,
      name: "Snake.js",
      tagline: "Retro Arcade Browser Snake",
      icon: "/images/games-app.svg",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Play Snake",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/Snake-js/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/Snake-js",
        },
        {
          id: 3,
          name: "About Snake.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Classic Arcade Snake in Vanilla JavaScript",
          image: "/images/projects/journey-snake.webp",
          description: [
            "A snappy, browser-playable remake of classic Snake built in vanilla JavaScript, HTML, and CSS.",
            "Practised game-loop timing, keyboard controls, collision detection, and score tracking with zero external frameworks.",
          ],
        },
        {
          id: 4,
          name: "Snake Preview.webp",
          icon: "/images/projects/journey-snake.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/journey-snake.webp",
        },
      ],
    },
    {
      id: 204,
      name: "Av-a-Card-Go",
      tagline: "Memory Game of Pairs",
      icon: "/images/games-app.svg",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Play Pairs",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/Av-a-card-go/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/Av-a-card-go",
        },
        {
          id: 3,
          name: "About Pairs.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Pairs.js — Interactive Card-Matching Game",
          image: "/images/projects/journey-pairs.webp",
          description: [
            "A browser card-matching game built in vanilla JavaScript to practise DOM state management, card shuffling, match tracking, and crisp flip interactions.",
          ],
        },
        {
          id: 4,
          name: "Pairs Preview.webp",
          icon: "/images/projects/journey-pairs.webp",
          kind: "file",
          fileType: "img",
          imageUrl: "/images/projects/journey-pairs.webp",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "By-the-lake.png",
      icon: "/images/me5.webp",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/me5.webp",
    },
    {
      id: 2,
      name: "Pigging-around.png",
      icon: "/images/me3.webp",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/me3.webp",
    },
    {
      id: 3,
      name: "Spontaneous-me.png",
      icon: "/images/me2.webp",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/me2.webp",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "Full-Stack Software Developer · United Kingdom",
      image: "/images/me.webp",
      imageStyle: "avatar",
      description: [
        "Hey, I’m Ricky — a self-taught full-stack developer based in the UK who went from writing my very first HTML page in 2023 to shipping full-stack Next.js 15, AI, real-time, and Web3 web applications from scratch.",
        "My core stack centres on React 19, Next.js 15, TypeScript, Node.js, tRPC, PostgreSQL / Supabase, and Stripe — alongside hands-on work with private local Mac AI (Ollama & LM Studio), E2B code sandboxes, voice AI, and Solidity smart contracts.",
        "I care deeply about calm, intuitive interfaces, mobile-first craft, and security-conscious engineering — including Row-Level Security (RLS), write-only AES-256 vaults, httpOnly auth, and strict CSP headers.",
        "Every featured build in this portfolio is public on GitHub with live interactive previews you can try straight away — plus a Games folder with the playable browser games I built along the way, starting with Yahtzee for my Grandmother.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Archive",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 301,
      name: "Portfolio 2025 (3D)",
      tagline: "Earlier Next.js 14 3D Portfolio",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/Portfolio2025",
        },
        {
          id: 2,
          name: "Archive Note.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "2025 Interactive 3D Portfolio Iteration",
          description: [
            "An earlier portfolio built with Next.js 14 and React 18 experimenting with interactive 3D models, smooth page transitions, and modern animations.",
            "Archived here as part of my build history — superseded by this macOS & iOS dual-shell portfolio.",
          ],
        },
      ],
    },
    {
      id: 302,
      name: "Infinite Horizons",
      tagline: "Node.js, Express & EJS Blog App",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/infinite-horizons/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/infinite-horizons",
        },
        {
          id: 3,
          name: "Archive Note.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Server-Rendered CRUD Blog Application",
          image: "/images/blog1.png",
          description: [
            "A full CRUD blog application built to master Express.js routing, server-side EJS templating, and RESTful create/edit/delete flows.",
          ],
        },
      ],
    },
    {
      id: 303,
      name: "Living Life On The Veg",
      tagline: "First HTML & CSS Debut Site",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/Living-Life-On-The-Veg/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/Living-Life-On-The-Veg",
        },
        {
          id: 3,
          name: "Archive Note.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "My First-Ever Web Development Project",
          image: "/images/veg.webp",
          description: [
            "My debut HTML and CSS site focused on growing fresh herbs and vegetables on a budget — kept in Archive to show where the coding journey began.",
          ],
        },
      ],
    },
    {
      id: 304,
      name: "Love Running",
      tagline: "Responsive HTML & CSS Club Site",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://rickylambert87.github.io/Love-Running/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/Love-Running",
        },
        {
          id: 3,
          name: "Archive Note.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Responsive Front-End Practice Build",
          description: [
            "An early responsive HTML & CSS website for a community running club, built while practising semantic markup, responsive grids, and mobile breakpoints.",
          ],
        },
      ],
    },
    {
      id: 305,
      name: "Safe Hands Security",
      tagline: "Business Website Prototype",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/SafeHands-Ltd/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/SafeHands-Ltd",
        },
        {
          id: 3,
          name: "Archive Note.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "Safe Hands Security & Supplies",
          description: [
            "An early commercial landing-page build exploring clean layout structure, service sections, and custom CSS styling.",
          ],
        },
      ],
    },
    {
      id: 306,
      name: "Portfolio 2024",
      tagline: "Early 2024 Portfolio Build",
      icon: "/images/folder.png",
      kind: "folder",
      children: [
        {
          id: 1,
          name: "Live Preview",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://techsavey2024.github.io/Ricky-Portfolio-2024/",
        },
        {
          id: 2,
          name: "GitHub Repo",
          icon: "/images/github-app.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/TechsAvey2024/Ricky-Portfolio-2024",
        },
        {
          id: 3,
          name: "Archive Note.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          subtitle: "First Generation Developer Portfolio (2024)",
          description: [
            "My 2024 JavaScript portfolio — preserved in Archive as a milestone showing how far my design and engineering craft have progressed.",
          ],
        },
      ],
    },
  ],
};

export const locations = resolveAssetTree({
  work: WORK_LOCATION,
  games: GAMES_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
});

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
