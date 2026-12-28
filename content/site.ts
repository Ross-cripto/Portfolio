/**
 * Every text of the site lives here; the components only lay it out.
 * public/Rosniel-Allesta-CV.pdf repeats this copy and these dates and must change with them.
 */

export const profile = {
  name: "Rosniel Allesta",
  role: "Product Engineer",
  lede: "I work across the whole product: the idea, the interface, the systems behind it and the AI inside it.",
  ledeMore:
    "Since 2022 that has taken me from tax automation to cloud infrastructure to a creator platform used by millions. Today I build Fanstories at DevFortress, and BetterLive, a company of my own.",
  email: "r16221639@gmail.com",
  github: "https://github.com/Ross-cripto",
  linkedin: "https://www.linkedin.com/in/rosniel-allesta/",
  cvPath: "/Rosniel-Allesta-CV.pdf",
  siteUrl: "https://portfolio-ross.vercel.app",
};

export const navigation = {
  label: "Main",
  links: [
    { label: "Experience", href: "#experience" },
    { label: "Products", href: "#products" },
    { label: "Contact", href: "#contact" },
    { label: "CV", href: profile.cvPath },
  ],
};

export type LayerName = "Idea" | "Interface" | "Systems" | "AI";

export type Layer = { name: LayerName; evidence: string };

/** From the first step of a product to the last. */
export const layers: readonly Layer[] = [
  { name: "Idea", evidence: "BetterLive started from one insight: notifications are easy to ignore." },
  { name: "Interface", evidence: "BetterLive covers every screen, at a moment that fits around your meetings." },
  { name: "Systems", evidence: "Fanstories runs for millions of users, with releases about six times a week." },
  { name: "AI", evidence: "At ALAMOPS, an agent that drafts, tests, critiques and repairs its own work." },
];

export const pauseButtonLabels = { pause: "Pause", play: "Play" };

type Tool = { label: string; wide?: true };

/** Keyed by the file name of the icon in drawings/tools. */
const TOOL_TABLE = {
  aws: { label: "AWS", wide: true },
  django: { label: "Django" },
  flask: { label: "Flask" },
  kotlin: { label: "Kotlin" },
  "local-ai-models": { label: "Local AI models" },
  mongodb: { label: "MongoDB" },
  mysql: { label: "MySQL", wide: true },
  nestjs: { label: "NestJS" },
  openai: { label: "OpenAI" },
  opencv: { label: "OpenCV" },
  postgresql: { label: "PostgreSQL" },
  python: { label: "Python" },
  react: { label: "React" },
  redis: { label: "Redis" },
  rust: { label: "Rust" },
  stripe: { label: "Stripe" },
  tauri: { label: "Tauri" },
  terraform: { label: "Terraform" },
  typescript: { label: "TypeScript" },
  yolo: { label: "YOLO" },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof TOOL_TABLE;

/** The same table, typed so that "wide" can be read on every tool. */
export const TOOLS: Record<ToolId, Tool> = TOOL_TABLE;

export const toolListLabel = "Built with";

export type ShowcaseId = "devfortress" | "alamops" | "innovacion-fiscal" | "betterlive" | "albedo";

/** `lead` is the bold part; `rest` starts with its own space or comma. */
export type Highlight = { lead: string; rest: string };

export type ShowcaseRecord = {
  id: ShowcaseId;
  name: string;
  oneLine: string;
  role?: string;
  period?: string;
  link?: { label: string; href: string };
  rowColor: string;
  rowInk: string;
  highlights: readonly [Highlight, Highlight];
  tools: readonly ToolId[];
};

export const devfortress: ShowcaseRecord = {
  id: "devfortress",
  name: "DevFortress",
  oneLine: "Fanstories, a subscription platform for creators.",
  role: "Full Stack Developer",
  period: "Feb 2026 – present",
  rowColor: "#CDBFFF",
  rowInk: "#1E0F45",
  highlights: [
    {
      lead: "One of two engineers building and running the whole product",
      rest: " for millions of users, with production releases about six times a week.",
    },
    {
      lead: "Made it faster by making it do less.",
      rest: " One background job took most of the database’s slow-query time, running every five minutes whether anyone needed it or not. I rebuilt it around real usage.",
    },
  ],
  tools: ["typescript", "react", "nestjs", "mysql", "redis", "stripe", "aws"],
};

export const alamops: ShowcaseRecord = {
  id: "alamops",
  name: "ALAMOPS",
  oneLine: "DevOps and multi-cloud consultancy.",
  role: "Full Stack Developer",
  period: "2023 – 2026",
  rowColor: "#841783",
  rowInk: "#fff",
  highlights: [
    {
      lead: "Led the build of AlamOps Cloud",
      rest: ", where teams design, deploy and audit infrastructure across AWS, Azure and Google Cloud. It raised operational efficiency by 30% and cut production downtime by 25%.",
    },
    {
      lead: "Built an AI agent that catches its own mistakes.",
      rest: " It drafts a cloud architecture, tests it against hard rules, critiques the result and repairs it before anyone sees it.",
    },
  ],
  tools: ["python", "flask", "react", "typescript", "mongodb", "redis", "terraform", "openai"],
};

export const innovacionFiscal: ShowcaseRecord = {
  id: "innovacion-fiscal",
  name: "Innovación Fiscal",
  oneLine: "Tax software for accountants and companies in Mexico.",
  role: "Full Stack Developer",
  period: "Feb 2022 – Jun 2023",
  rowColor: "#B9DCFF",
  rowInk: "#0E1F55",
  highlights: [
    {
      lead: "Turned hours of manual work into minutes.",
      rest: " Built the automation that collects invoices in bulk from the tax authority, stores them encrypted and delivers them to each client.",
    },
    { lead: "Made it hold up at volume", rest: ", with sensitive data and an integration 20% more efficient." },
  ],
  tools: ["python", "django", "react", "postgresql"],
};

export const betterlive: ShowcaseRecord = {
  id: "betterlive",
  name: "BetterLive",
  oneLine: "Gets people moving during the workday, in breaks of a minute or less.",
  role: "Founder",
  period: "Jun 2026 – present",
  link: { label: "betterlive.app", href: "https://betterlive.app" },
  rowColor: "#A6EF78",
  rowInk: "#10200A",
  highlights: [
    {
      lead: "Built on one insight: notifications are easy to ignore.",
      rest: " So BetterLive covers every screen instead, at a moment that fits around your meetings.",
    },
    {
      lead: "From an empty repo to a product on sale in under six months.",
      rest: " Two people and one Rust core behind Windows, macOS and Linux. iOS and Android are next.",
    },
  ],
  tools: ["rust", "tauri", "react", "django", "postgresql", "kotlin"],
};

export const albedo: ShowcaseRecord = {
  id: "albedo",
  name: "Albedo",
  oneLine: "Gives physical spaces the numbers a website takes for granted: ",
  link: { label: "albedo.ia.br", href: "https://albedo.ia.br" },
  rowColor: "#0B3B2A",
  rowInk: "#fff",
  highlights: [
    {
      lead: "Works with the cameras already on the wall.",
      rest: " Video is processed on site and discarded, so only numbers leave the building. No facial recognition.",
    },
    {
      lead: "Answers you can check.",
      rest: " Ask in plain language and the AI assistant replies from the counts, showing the period it used. It never sees an image.",
    },
  ],
  tools: ["python", "yolo", "opencv", "local-ai-models"],
};

/** The end of Albedo's line: each phrase lights up in turn with the scroll. */
export const albedoKeyPhrases = [
  { phrase: "how many people came", after: ", " },
  { phrase: "where they went", after: " and " },
  { phrase: "where they stopped", after: "." },
];

export const experience = [devfortress, alamops, innovacionFiscal];

export const products = [betterlive, albedo];

export const sectionTitles = { experience: "Experience", products: "Products" };

export type AgentStep = "Draft" | "Test" | "Critique" | "Repair" | "Ready";

export const agentSteps: readonly AgentStep[] = ["Draft", "Test", "Critique", "Repair", "Ready"];

export type InvoiceStep = "Tax authority" | "Invoices" | "Encrypted" | "Each client";

export const invoiceSteps: readonly InvoiceStep[] = ["Tax authority", "Invoices", "Encrypted", "Each client"];

export const betterliveCaptions = {
  computer: "BetterLive covering a computer screen with a 15 second squat break",
  phone: "BetterLive on a phone, showing a cross-body stretch",
};

export const albedoCaptions = {
  model: "Scale model of a shopping centre, the kind of space Albedo measures",
  zones: "Albedo marking zones and people in a shop camera view",
  panel: "Albedo dashboard with entries, exits, peak time and average stay",
  footageCredit: "Shop footage: Intel IoT DevKit, CC BY 4.0",
};

export const contact = {
  title: "Contact",
  links: [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ],
  download: { label: "CV (PDF)", href: profile.cvPath },
};

export const notFoundPage = {
  title: "This page doesn’t exist",
  heading: "This page doesn’t exist.",
  text: "My work, my products and how to reach me are all on the home page.",
  button: "Go to the home page",
};
