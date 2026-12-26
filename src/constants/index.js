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
    title: "Living Life On The Veg — My Debut in Web Development",
    summary:
      "My very first HTML and CSS project — learning semantic markup, responsive grids, and styling layouts from scratch.",
    image: "/images/veg.webp",
    link: "https://techsavey2024.github.io/Living-Life-On-The-Veg/",
    cta: "View Live Site",
  },
  {
    id: 2,
    date: "Sep 2023 – Jul 2024",
    stage: "JavaScript Games",
    title: "Yahtzee for My Grandmother, Minimax Chess AI & Browser Games",
    summary:
      "Started by building Yahtzee in vanilla JS for my Grandmother, then pushed into algorithms and DOM state with a Minimax Chess AI, Snake, and a Pairs card game.",
    image: "/images/yahtzee.webp",
    link: "https://techsavey2024.github.io/Yahtzee-js/",
    cta: "Play Yahtzee Live",
  },
  {
    id: 3,
    date: "Apr 2024",
    stage: "Backend Foundations",
    title: "Infinite Horizons — Full-Stack Blog with Node, Express & EJS",
    summary:
      "Stepped into backend engineering by building a full CRUD blog web application with Express routing, server-side EJS templates, and live post management.",
    image: "/images/blog1.png",
    link: "https://techsavey2024.github.io/infinite-horizons/",
    cta: "Explore Live",
  },
  {
    id: 4,
    date: "2025",
    stage: "Full-Stack Commerce",
    title: "Boutique Storefront Template — White-Label eCommerce & Stripe Checkout",
    summary:
      "Engineered a client-ready, white-label storefront and admin dashboard with httpOnly JWT refresh cookies, MongoDB baskets, Cloudinary media, and server-verified Stripe payments.",
    image: "/images/projects/boutique-hero.webp",
    link: "https://github.com/RickyLambert87/boutique-storefront-template",
    cta: "View on GitHub",
  },
  {
    id: 5,
    date: "2026",
    stage: "AI, Realtime & Security",
    title: "Shipping Relay, Gate 35, Parley, Jot & PATCHBAY",
    summary:
      "Levelled up to React 19, Next.js 15, TypeScript, tRPC, PostgreSQL / Supabase RLS, local Mac AI, E2B sandboxes, and real-time collaborative apps with interactive live demos.",
    image: "/images/projects/relay-desk.webp",
    link: "https://rickylambert87.github.io/relay/",
    cta: "Try Relay Live",
  },
  {
    id: 6,
    date: "Present",
    stage: "OS Craft",
    title: "Interactive macOS Desktop & iPhone (iOS) Portfolio",
    summary:
      "Designed and engineered this dual-shell portfolio with a draggable macOS desktop, native iPhone home screen, playable Games library, WebP media, and an executive CV reader.",
    image: "/images/projects/portfolio-preview.webp",
    link: "https://github.com/RickyLambert87/MacOS-Portfolio",
    cta: "View Source",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React 19", "Next.js 15", "TypeScript", "Vite"],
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
          description: [
            "A browser-playable Chess AI built in JavaScript using chess.js for game rules and chessboard.js for the interactive board UI.",
            "Implements the Minimax search algorithm optimised with Alpha-Beta pruning and piece-square evaluation tables to calculate smart responses and track live board advantage.",
          ],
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
          description: [
            "A snappy, browser-playable remake of classic Snake built in vanilla JavaScript, HTML, and CSS.",
            "Practised game-loop timing, keyboard controls, collision detection, and score tracking with zero external frameworks.",
          ],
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
          description: [
            "A browser card-matching game built in vanilla JavaScript to practise DOM state management, card shuffling, match tracking, and crisp flip interactions.",
          ],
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
