/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text, links, projects and skills in this file only —
 *  components read from it and never need to change.
 *
 *  Anything still wrapped in [square brackets] is a placeholder.
 *  Search this file for "[" or "TODO" to find what's left.
 * ─────────────────────────────────────────────────────────────
 */

export type LinkItem = { label: string; href: string };

export type Stat = { value: string; label: string; note?: string };

export type Experience = {
  company: string;
  location: string;
  role: string;
  period: string;
  summary: string;
  logo: string; // path inside /public
  bullets: string[];
  tags: string[];
};

export type Leadership = {
  role: string;
  org: string;
  period: string;
  logo: string;
  bullets: string[];
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  tagline: string;
  description: string;
  bullets: string[];
  tags: string[];
  links: { code?: string; live?: string };
};

export type SkillGroup = { title: string; items: string[] };

/* ── Site / SEO ─────────────────────────────────────────────── */
export const site = {
  name: "Altamash Zahid",
  title: "Altamash Zahid — Low-latency C++ & Systems Engineer",
  description:
    "Final-year ECE student at IIT Roorkee building low-latency systems in C++: storage engines, trading infrastructure and P2P networking.",
  // GitHub Pages URL; the base path (e.g. /My-portfolio) is added automatically at build time.
  url: `https://altamashzahid.github.io${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`,
  locale: "en_IN",
  avatar: "/avatar.jpg", // square photo: nav, contact section, favicon
  portrait: "/portrait.jpg", // 4:5 photo shown next to the name in the hero
  email: "altamash4172@gmail.com",
  resume: "/resume.pdf",
  twitterHandle: "", // optional, e.g. "@handle"
  keywords: [
    "Altamash Zahid",
    "C++",
    "low latency",
    "systems engineer",
    "IIT Roorkee",
    "storage engine",
    "trading systems",
    "software engineer portfolio",
  ],
};

export const socials = {
  github: { label: "GitHub", href: "https://github.com/AltamashZahid" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/[your-linkedin-handle]" },
  codeforces: { label: "Codeforces", href: "https://codeforces.com/profile/Sinerat" },
} satisfies Record<string, LinkItem>;

export const nav: LinkItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Leadership", href: "#leadership" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/* ── Hero ───────────────────────────────────────────────────── */
export const hero = {
  eyebrow: "Portfolio / 2026",
  intro:
    "I build low-latency systems in C++ — storage engines, trading infra, and P2P networking.",
  subline: "Electronics & Communication Engineering · IIT Roorkee · B.Tech 2027",
  primaryCta: { label: "View projects", href: "#projects" },
  secondaryCta: { label: "Get in touch", href: "mailto:altamash4172@gmail.com" },
};

/* ── 01 About ───────────────────────────────────────────────── */
export const about = {
  label: "About me",
  title: "Systems close to the machine, built to survive failure.",
  bio: [
    "I'm a final-year Electronics & Communication Engineering student at IIT Roorkee. A strong physics background pulled me toward systems: I like knowing where the microseconds and bytes go.",
    "Most of my work is low-latency C++: storage engines, trading infrastructure and networking. I measure before I optimise and test my code by deliberately breaking it. I spend the rest of my time on systems design and competitive programming.",
    "Off the keyboard, I do stand-up comedy.",
  ],
  chips: ["C++20", "Systems", "Networking", "Databases"],
  education: {
    school: "Indian Institute of Technology Roorkee",
    degree: "B.Tech, Electronics & Communication Engineering",
    period: "2023 – 2027",
    detail: "CGPA 7.756 · JEE Advanced AIR 1101 · JEE Main AIR 277",
    logo: "/logos/iitr.svg", // TODO: replace with the official IIT Roorkee logo
  },
  stats: [
    { value: "6+", label: "Projects shipped" },
    { value: "1", label: "Internship", note: "Samsung R&D" },
    { value: "3", label: "Leadership roles" },
    { value: "1923", label: "Codeforces", note: "Sinerat · Candidate Master" },
  ] satisfies Stat[],
};

/* ── 02 Experience ──────────────────────────────────────────── */
export const experience: Experience[] = [
  {
    company: "Samsung R&D Institute India",
    location: "Noida",
    role: "Software Development Engineer Intern",
    period: "May – Jul 2026",
    summary: "Galaxy Watch firmware on NuttX RTOS.",
    logo: "/logos/samsung.svg", // TODO: replace with the Samsung logo
    bullets: [
      "Designed a paging-based RAM allocator in C++ for NuttX RTOS firmware, taking heap allocation off the hot path and eliminating heap-overflow risk.",
      "Ported Avro C serialisation to NuttX on top of the pool allocator, giving deterministic memory use under real-time load.",
      "Built an append-only flash logging pipeline with CRC32 checks and sync markers for crash recovery of real-time sensor data.",
    ],
    tags: ["C++", "NuttX RTOS", "Memory allocators", "Avro", "Bluetooth", "LVGL"],
  },
];

/* ── 03 Leadership ──────────────────────────────────────────── */
export const leadership: Leadership[] = [
  {
    role: "Joint Secretary, Editorial",
    org: "Outreach Cell, IIT Roorkee",
    period: "2025 – 26",
    logo: "/logos/outreach.svg", // TODO: replace with the Outreach Cell logo
    bullets: [
      "Organised GambitoR, a national-level exam taken by 30,000+ students.",
      "[Add a line on what the editorial team owned: papers, content, team size]",
    ],
  },
  {
    role: "Undergraduate Teaching Assistant",
    org: "Signals & Systems, ECE Department",
    period: "2026",
    logo: "/logos/iitr.svg",
    bullets: [
      "Mentored 120+ first-year students in Signals & Systems.",
      "[Add a line on tutorials, problem sets or evaluation]",
    ],
  },
  {
    role: "Organiser, Codify Rumble",
    org: "Cognizance, IIT Roorkee",
    period: "2024",
    logo: "/logos/cognizance.svg", // TODO: replace with the Cognizance logo
    bullets: [
      "Ran a national-level Codeforces contest at Cognizance, IIT Roorkee's tech fest.",
      "[Add a line on problem setting, testing or participation numbers]",
    ],
  },
  // To add your stand-up comedy role, copy a block above, e.g.:
  // { role: "[Comedy role]", org: "[Club / venue]", period: "[Year]", logo: "/logos/[logo].svg", bullets: ["[...]"] },
];

/* ── 04 Projects ────────────────────────────────────────────── */
export const projects: Project[] = [
  {
    slug: "persistkv",
    title: "PersistKV",
    year: "[2025]",
    tagline: "Crash-safe key-value storage engine in C++",
    description:
      "A thread-safe, crash-safe storage engine built on a B+Tree, with a write-ahead log, recovery and consistent read views.",
    bullets: [
      "B+Tree with overflow pages for values up to 1 MB, safe under concurrent readers and writers.",
      "CRC32-checked WAL with atomic batches and group commit: 4× durable throughput on 16 threads.",
      "Recovery validated with fault injection and a crash fuzzer (500 crashes per CI build), plus ASan and TSan in CI.",
    ],
    tags: ["C++", "B+Tree", "WAL", "Concurrency", "GitHub Actions"],
    links: { code: "https://github.com/AltamashZahid/persist_KV" },
  },
  {
    slug: "deribit-engine",
    title: "C++ Deribit Engine",
    year: "[2025]",
    tagline: "C++20 low-latency trading engine",
    description:
      "A trading engine on Deribit Testnet's exchange-native API, with a pluggable strategy interface, idempotent order flow and a tick recorder.",
    bullets: [
      "Arena parsing and a flat order book give 38 µs tick-to-order.",
      "Place, edit, cancel and cancel-all over JSON-RPC, with idempotency keys so each order is sent at most once.",
      "Lock-free SPSC tick recorder (112 ns per call, 0 drops live) with replay at 300K msg/s; market-data server sustains 100K msg/s across 1,000 clients.",
    ],
    tags: ["C++20", "WebSockets", "JSON-RPC", "Lock-free", "Linux"],
    links: { code: "https://github.com/AltamashZahid/C-Deribit-Engine" },
  },
  {
    slug: "p2p-share",
    title: "P2P Share",
    year: "[2025]",
    tagline: "Encrypted peer-to-peer file sharing",
    description:
      "A decentralised file-sharing app in C++17: files move directly between browsers over WebRTC, and the server never sees the plaintext.",
    bullets: [
      "WebRTC data channels with a lightweight WebSocket signalling server.",
      "SHA-256 per-chunk verification for integrity on unreliable links.",
      "Zero-knowledge AES-256-GCM encryption, with the key carried in the link fragment.",
    ],
    tags: ["C++17", "WebRTC", "OpenSSL", "CMake"],
    links: { code: "https://github.com/AltamashZahid/p2p-share-files" },
  },
  {
    slug: "pinch",
    title: "Pinch",
    year: "[2026]",
    tagline: "Turn chat screenshots into comics",
    description:
      "A web app that reads a chat screenshot, understands the conversation and redraws it as a comic strip. Storage runs on PersistKV.",
    bullets: [
      "Tesseract OCR extracts speakers and messages from the screenshot.",
      "Groq LLMs script the panels; Hugging Face models generate the art.",
      "[Add a result: latency, users, or a design decision]",
    ],
    tags: ["Tesseract OCR", "Groq", "Hugging Face", "PersistKV"],
    links: { code: "https://github.com/AltamashZahid", live: "" }, // TODO: repo + live URL
  },
  {
    slug: "ourminar",
    title: "OurMinar",
    year: "[2026]",
    tagline: "Community app for the IIT Roorkee campus masjid",
    description:
      "[One or two sentences on what OurMinar does: prayer times, announcements, events?]",
    bullets: ["[Feature or result]", "[Feature or result]", "[Feature or result]"],
    tags: ["[Tech]", "[Tech]"],
    links: { code: "", live: "" }, // TODO: links
  },
  {
    slug: "btp",
    title: "B.Tech Project",
    year: "[2026]",
    tagline: "AI speech therapy: audio-visual sync",
    description:
      "[One or two sentences on the project: aligning a therapist's speech with generated video for speech-therapy practice?]",
    bullets: ["[Approach]", "[Model / pipeline]", "[Result]"],
    tags: ["Python", "[Tech]"],
    links: { code: "", live: "" }, // TODO: links
  },
];

/* ── 05 Skills ──────────────────────────────────────────────── */
export const skills: SkillGroup[] = [
  { title: "Languages", items: ["C++17 / C++20", "C", "Python"] },
  {
    title: "Systems & Backend",
    items: [
      "Multithreading & lock-free queues",
      "Memory allocators",
      "WAL / B+Tree storage",
      "Crash recovery & fault injection",
      "NuttX RTOS",
    ],
  },
  {
    title: "Networking",
    items: ["WebSockets", "WebRTC", "TLS / OpenSSL", "JSON-RPC", "Bluetooth"],
  },
  {
    title: "Tools / DevOps",
    items: ["Linux", "Git", "CMake", "GitHub Actions", "ASan / TSan", "Perforce", "LVGL"],
  },
];

/* ── 06 Contact ─────────────────────────────────────────────── */
export const contact = {
  label: "Get in touch",
  title: "Let's build something fast.",
  blurb:
    "I'm looking for SDE roles in systems, infrastructure and low-latency engineering. If you're working on something where performance and correctness matter, I'd like to hear about it.",
  badge: "Open to SDE opportunities",
};

export const footer = {
  text: "© 2026 Altamash Zahid · Built with Next.js + TypeScript",
};
