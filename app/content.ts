// Every fact on the site lives here. Each one is checked against the public
// repo or npm; nothing is estimated.

export const GITHUB = "https://github.com/dxbh0517";

export type Episode = {
  n: string;
  name: string;
  /** The episode title, set as a subtitle. */
  subtitle: string;
  line: string;
  /** The day the repo went up on GitHub. */
  aired: string;
  /** What the repo measures: a count, a version. */
  reading: string[];
  /** A fuller explanation, shown under "More about this episode". */
  details: string[];
  /** Separately published packages in this repo, shown as the episode's parts. */
  parts?: { name: string; version: string; short: string; line: string; href: string }[];
  /** The repo; the name links here. */
  home: string;
  links: { label: string; href: string }[];
};

export const episodes: Episode[] = [
  {
    n: "05",
    name: "dxbh-ui",
    details: [
      "A shadcn registry: you install a component's source with one command, and from then on it is your code to change.",
      "Every component was lifted from a product I run and rewritten to one bar: motion you can interrupt mid-flight, honest feedback, a reduced-motion path, and no framework lock-in. Nothing imports Next.js and nothing needs Radix; it is Tailwind v4 and React 19.",
      "Highlights: a grouped command palette, a data table with sticky headers and sortable columns, a trend chart you can inspect from the keyboard, and a snap rail that keeps the speed of your flick.",
    ],
    aired: "2026-11-28",
    subtitle: "The one about parts",
    line: "React components for shadcn, installed as source.",
    reading: ["24 components", "9 foundations"],
    home: `${GITHUB}/dxbh-ui`,
    links: [{ label: "ui.dxbh.dev", href: "https://ui.dxbh.dev" }],
  },
  {
    n: "04",
    name: "better-auth-plugins",
    parts: [
      {
        name: "better-auth-anilist",
        version: "0.1.0",
        short: "Sign in with AniList.",
        line: "Sign in with AniList. AniList's OAuth is not quite standard: the token endpoint wants JSON, the profile only comes from GraphQL, and no email is shared. It handles all three, giving each user a non-deliverable .invalid address for Better Auth to key on.",
        href: "https://www.npmjs.com/package/better-auth-anilist",
      },
      {
        name: "better-auth-plunk",
        version: "0.1.0",
        short: "Plunk email codes that report failures.",
        line: "Email one-time codes sent through Plunk. It is Better Auth's own email OTP plugin with sending filled in, plus one fix: a failed send answers 503 with EMAIL_SEND_FAILED instead of success and a code that never arrives.",
        href: "https://www.npmjs.com/package/better-auth-plunk",
      },
    ],
    details: [
      "Two small plugins for Better Auth, pulled out of apps running in production and tested against a real Better Auth instance.",
      "Both target Better Auth 1.7 and later, ship as ES modules, and publish to npm through trusted publishing. Proposals to move both fixes upstream into Better Auth are drafted.",
    ],
    aired: "2026-11-26",
    subtitle: "The one about signing in",
    line: "AniList sign-in and honest email codes.",
    reading: ["2 packages"],
    home: `${GITHUB}/better-auth-plugins`,
    links: [],
  },
  {
    n: "03",
    name: "dxbh-skills",
    details: [
      "Agent skills for Claude Code, Codex, Cursor and T3 Code. Each one is a folder with a SKILL.md and, where it helps, a small standard-library Python script, so there is nothing to build or install.",
      "One script links every skill into every agent, so a git pull updates them all at once.",
      "The seven: signalbox sends each phase of a task to the cheapest model with usage left; ship takes work from pull request to merged and deployed; pr-triage spends nothing on noise; council has several models score the same work; design-pass, responsive-qa and feature-audit check how an interface looks, fits and works.",
    ],
    aired: "2026-11-24",
    subtitle: "The one about the plan",
    line: "Agent skills that spend models where they earn it.",
    reading: ["7 skills"],
    home: `${GITHUB}/dxbh-skills`,
    links: [{ label: "skills.dxbh.dev", href: "https://skills.dxbh.dev" },
      { label: "signalbox", href: `${GITHUB}/skill-signalbox` },
    ],
  },
  {
    n: "02",
    name: "evolution-omarchy",
    details: [
      "An unofficial fork of GNOME Evolution 3.62.1 for the Omarchy Linux desktop, with an Apple Mail inspired layout and a Tokyo Night palette.",
      "It adds unified All Inboxes and All Sent folders, a sidebar that folds into an icon rail, a reading layout that adapts to the window width, shortcut hints when you hold Ctrl, and new mail in real time over IMAP IDLE.",
      "It installs alongside the packaged Evolution, so the original stays as a fallback.",
    ],
    aired: "2026-11-19",
    subtitle: "The one about the inbox",
    line: "Evolution mail, one inbox, Tokyo Night.",
    reading: ["Evolution 3.62.1"],
    home: `${GITHUB}/evolution-omarchy`,
    links: [],
  },
  {
    n: "01",
    name: "switchyard",
    details: [
      "One small Python process that lets several local AI services share a single NVIDIA GPU without fighting over memory.",
      "By default only one engine holds the GPU at a time: Switchyard puts the current one to sleep, wakes the one a request needs, and streams the answer through. A shared mode keeps several engines awake while they fit, and a training mode hands the whole card to a fine-tuning job.",
      "It also makes OpenVINO Model Server speak the standard OpenAI API, serves speech-to-text on the CPU, and has a local dashboard. Every part is optional, and clients keep their ports.",
    ],
    aired: "2026-11-08",
    subtitle: "The one about the tracks",
    line: "One GPU, shared by vLLM and ComfyUI.",
    reading: ["v0.1.0"],
    home: `${GITHUB}/switchyard`,
    links: [],
  },
];

export type Origin = {
  name: string;
  /** The flat cel colour its card is painted in. */
  cel: "orange" | "teal" | "pink";
  line: string;
  href: string;
  host: string;
  /** Open-source parts that came out of the app, each linked to its docs or package. */
  gave: { name: string; href: string }[];
};

export const origins: Origin[] = [
  {
    name: "anidub",
    cel: "orange",
    line: "English dub status for 12,000+ titles, with a public API and an AniList extension.",
    href: "https://anidub.moe",
    host: "anidub.moe",
    gave: [
      { name: "copy-button", href: "https://ui.dxbh.dev/docs/copy-button" },
      { name: "command-palette", href: "https://ui.dxbh.dev/docs/command-palette" },
      { name: "local-time", href: "https://ui.dxbh.dev/docs/local-time" },
      { name: "use-client-value", href: "https://ui.dxbh.dev/r/use-client-value.json" },
      { name: "use-now", href: "https://ui.dxbh.dev/r/use-now.json" },
    ],
  },
  {
    name: "Koryaku",
    cel: "teal",
    line: "Checks your AniList against each challenge and writes your entry code.",
    href: "https://koryaku.vercel.app",
    host: "koryaku.vercel.app",
    gave: [
      { name: "countdown", href: "https://ui.dxbh.dev/docs/countdown" },
      { name: "use-now", href: "https://ui.dxbh.dev/r/use-now.json" },
      { name: "better-auth-anilist", href: "https://www.npmjs.com/package/better-auth-anilist" },
    ],
  },
  {
    name: "Kanshelf",
    cel: "pink",
    line: "A shelf that knows which edition of each volume you own. Scan a cover to add it.",
    href: "https://kanshelf.com",
    host: "kanshelf.com",
    gave: [
      { name: "snap-rail", href: "https://ui.dxbh.dev/docs/snap-rail" },
      { name: "segmented", href: "https://ui.dxbh.dev/docs/segmented" },
      { name: "star-rating", href: "https://ui.dxbh.dev/docs/star-rating" },
      { name: "page-states", href: "https://ui.dxbh.dev/docs/page-states" },
      { name: "spring", href: "https://ui.dxbh.dev/r/spring.json" },
      { name: "better-auth-plunk", href: "https://www.npmjs.com/package/better-auth-plunk" },
    ],
  },
];

export type Install = { id: string; tab: string; command: string; note: string };

export const installs: Install[] = [
  {
    id: "component",
    tab: "A component",
    command: "npx shadcn@latest add https://ui.dxbh.dev/r/copy-button.json",
    note: "The source lands in your project. Change it however you like.",
  },
  {
    id: "skill",
    tab: "A skill",
    command: "git clone https://github.com/dxbh0517/dxbh-skills && cd dxbh-skills && ./install.sh signalbox",
    note: "Symlinked for Claude Code, Codex and Cursor; git pull updates all three.",
  },
  {
    id: "auth",
    tab: "An auth plugin",
    command: "pnpm add better-auth-anilist",
    note: "For Better Auth ^1.7, ESM only.",
  },
];
