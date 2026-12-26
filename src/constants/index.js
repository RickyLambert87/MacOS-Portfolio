const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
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
    date: "May 5, 2023",
    title:
      "This was my first ever attempt at HTML and CSS, My Debut in Web Development",
    image: "/images/veg.webp",
    link: "https://github.com/TechsAvey2024/Living-Life-On-The-Veg",
  },
  {
    id: 2,
    date: "Sep 16, 2023",
    title:
      "I had to build this as it was my Grandmother's favourite game Yahtzee, made in HTML, CSS & JavaScript",
    image: "/images/yahtzee.webp",
    link: "https://github.com/TechsAvey2024/Yahtzee-js?tab=readme-ov-file",
  },
  {
    id: 3,
    date: "Apr 28, 2024",
    title:
      "Infinite Horizons: The goal of this project is to create a Blog web application using Node.js, Express.js, and EJS.",
    image: "/images/blog1.png",
    link: "https://github.com/TechsAvey2024/infinite-horizons",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript"],
  },
  {
    category: "Mobile",
    items: ["React Native"],
  },
  {
    category: "Styling",
    items: ["TailwindCSS", "Sass", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "EJS"],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Docker"],
  },
];

const socials = [
  {
    id: 1,
    text: "GitHub",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/RickyLambert87",
  },
  {
    id: 2,
    text: "Platform",
    icon: "/icons/atom.svg",
    bg: "#4bcb63",
    link: "https://ricky-dev.co.uk/",
  },
  {
    id: 3,
    text: "Twitter/X",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "https://x.com/autisticrick87",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/ricky-lambert",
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

const CONTACT_EMAIL = "Ricky-dev@outlook.com";

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
  CONTACT_EMAIL,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "Little Sprouts & Co Ecommerce Web App",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5",
      windowPosition: "top-[5vh] right-80",
      children: [
        {
          id: 1,
          name: "Little Sprouts.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "The Little Sprouts eCommerce website is a sleek and modern platform designed for shopping the latest collections of natural products.",
            "Instead of a simple online store, it delivers an immersive experience with bold visuals, interactive product displays, and smooth navigation.",
            "Think of it like walking into a flagship Holland & Barrett store—but right from your phone or laptop.",
            "It's built with Next.js and Tailwind, ensuring fast performance, responsive design, and a clean, premium look.",
          ],
        },
        {
          id: 2,
          name: "little-sprouts.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/littlesproutes",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "little-sprouts.png",
          icon: "/images/sprouts.webp",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/sprouts.webp",
        },
        {
          id: 6,
          name: "little-sprouts-home.png",
          icon: "/images/logo.webp",
          kind: "file",
          fileType: "img",
          position: "top-52 right-20",
          imageUrl: "/images/little.webp",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "AI Support Agent",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[20vh] right-130",
      children: [
        {
          id: 1,
          name: "Customer Support Agent.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "The AI B2B Customer Support Agent is a smart platform that streamlines business support using AI-driven responses.",
            "It helps companies handle customer queries faster, providing instant, context-aware answers without manual effort.",
            "Think of it like having a virtual support team—analysing issues, suggesting solutions, and improving customer satisfaction.",
            "Built with Next.js and Tailwind, the app is fast, responsive, and looks professional across all devices.",
          ],
        },
        {
          id: 2,
          name: "support-agent.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/Echo-ai",
          position: "top-20 left-20",
        },
        {
          id: 4,
          name: "echo-agent.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/project-2.webp",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "YouTube Clone",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[53vh] left-70",
      children: [
        {
          id: 1,
          name: "NewTube Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "NewTube is a modern video platform that lets users upload, share, and explore content seamlessly from their desktops.",
            "It’s designed for speed and convenience, so you can watch, post, and manage videos without waiting or interruptions.",
            "Users can organise playlists, follow creators, and receive real-time notifications for new uploads.",
            "Built with Next.js, the app runs smoothly on both iOS and Android, featuring a clean, responsive interface.",
          ],
        },
        {
          id: 2,
          name: "newtube.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/new-tube",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "newtube.svg",
          icon: "/images/newtube.svg",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/newtube.svg",
        },
      ],
    },

    // ▶ Project 4
    {
      id: 8,
      name: "Boutique Storefront Template",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 left-80",
      windowPosition: "top-[5vh] left-20",
      children: [
        {
          id: 1,
          name: "Boutique Storefront.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          subtitle: "White-Label Full-Stack E-Commerce Template",
          description: [
            "Boutique Storefront Template is a customisable, client-ready full-stack online shop built with React, Vite, Tailwind CSS, Express, MongoDB, Cloudinary, and Stripe.",
            "Shop owners can rebrand the entire site directly from the Admin Dashboard without touching code—uploading their logo, renaming the store, switching between 5 curated accessible colour themes with live preview, editing categories and cover photos, and updating delivery, returns, and privacy policies.",
            "Checkout is engineered for real-world security: prices and stock are verified on the server from MongoDB, Stripe Checkout dynamically supports Card, Apple Pay, Google Pay, PayPal, and Revolut Pay alongside shipping address collection, and a signed Stripe webhook handles idempotent order fulfilment.",
            "Includes a complete 5-tab Admin Dashboard covering product creation, product editing with In Stock / Sold Out controls, customer order management with shipping details, live Store Settings, and 7-day sales analytics.",
          ],
        },
        {
          id: 2,
          name: "boutique-storefront.github",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/RickyLambert87/boutique-storefront-template",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "storefront-preview.webp",
          icon: "/images/boutique-storefront.webp",
          kind: "file",
          fileType: "img",
          position: "top-52 left-10",
          imageUrl: "/images/boutique-storefront.webp",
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
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/me5.webp",
    },
    {
      id: 2,
      name: "Pigging-around.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/me3.webp",
    },
    {
      id: 3,
      name: "Spontaneous-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/me2.webp",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/me.webp",
      description: [
        "Hey! I’m Ricky 👋, a full-stack and blockchain self-taught developer who loves building web3 projects and practical apps from scratch.",
        "I focus on JavaScript, React, Next.js, and smart contracts—and I’m all about making things run smooth, fast, and intuitive.",
        "I enjoy clean UI, good UX, and writing code that’s readable, maintainable, and actually works without pulling your hair out.",
        "When I’m not coding, you’ll find me experimenting with AI, blockchain tech, exploring new frameworks, or geeking out over the latest dev tools 😎",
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
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.webp",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.webp",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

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
