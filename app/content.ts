// Every fact on the site lives here. Each one is checked against the public
// repo or npm; nothing is estimated.

export const GITHUB = "https://github.com/dxbh0517";

export type Episode = {
  n: string;
  name: string;
  /** Episode title, read as a fansub would set it. */
  ja: string;
  jaReading: string;
  line: string;
  /** What the repo measures: a count, a version. */
  reading: string[];
  /** The repo; the name links here. */
  home: string;
  links: { label: string; href: string }[];
};

export const episodes: Episode[] = [
  {
    n: "01",
    name: "dxbh-ui",
    ja: "部品の話",
    jaReading: "The one about parts",
    line: "React components for shadcn, installed as source.",
    reading: ["24 components", "9 foundations"],
    home: `${GITHUB}/dxbh-ui`,
    links: [{ label: "ui.dxbh.dev", href: "https://ui.dxbh.dev" }],
  },
  {
    n: "02",
    name: "dxbh-skills",
    ja: "段取りの話",
    jaReading: "The one about the plan",
    line: "Agent skills that spend models where they earn it.",
    reading: ["7 skills"],
    home: `${GITHUB}/dxbh-skills`,
    links: [{ label: "signalbox", href: `${GITHUB}/skill-signalbox` },
    ],
  },
  {
    n: "03",
    name: "better-auth-plugins",
    ja: "認証の話",
    jaReading: "The one about signing in",
    line: "AniList sign-in and honest email codes.",
    reading: ["2 packages", "v0.1.0"],
    home: `${GITHUB}/better-auth-plugins`,
    links: [{ label: "npm", href: "https://www.npmjs.com/package/better-auth-anilist" },
    ],
  },
  {
    n: "04",
    name: "switchyard",
    ja: "線路の話",
    jaReading: "The one about the tracks",
    line: "One GPU, shared by vLLM and ComfyUI.",
    reading: ["v0.1.0"],
    home: `${GITHUB}/switchyard`,
    links: [],
  },
  {
    n: "05",
    name: "evolution-omarchy",
    ja: "受信箱の話",
    jaReading: "The one about the inbox",
    line: "Evolution mail, one inbox, Tokyo Night.",
    reading: ["Evolution 3.62.1"],
    home: `${GITHUB}/evolution-omarchy`,
    links: [],
  },
];

export type Origin = {
  name: string;
  kanji: string;
  kanjiGloss: string;
  line: string;
  href: string;
  host: string;
  gave: string[];
};

export const origins: Origin[] = [
  {
    name: "anidub",
    kanji: "吹替",
    kanjiGloss: "fukikae, a dub",
    line: "English dub status for 12,000+ anime, with a public API and an AniList extension.",
    href: "https://anidub.moe",
    host: "anidub.moe",
    gave: ["copy-button", "command-palette", "local-time", "use-client-value", "use-now"],
  },
  {
    name: "Kōryaku",
    kanji: "攻略",
    kanjiGloss: "kōryaku, a walkthrough",
    line: "A companion for AniList's watching and reading challenges.",
    href: "https://koryaku.vercel.app",
    host: "koryaku.vercel.app",
    gave: ["countdown", "use-now", "better-auth-anilist"],
  },
  {
    name: "Kanshelf",
    kanji: "巻",
    kanjiGloss: "kan, a numbered volume",
    line: "The manga shelf that knows which edition you own.",
    href: "https://kanshelf.com",
    host: "kanshelf.com",
    gave: ["snap-rail", "segmented", "star-rating", "page-states", "spring", "better-auth-plunk"],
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
