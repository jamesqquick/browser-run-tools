export interface UseCase {
  title: string;
  description: string;
  toolHref: string;
  toolLabel: string;
  featured?: boolean;
}

export const useCases: UseCase[] = [
  {
    title: "Automated marketing assets",
    description:
      "Generate fresh product screenshots for landing pages, pitch decks, and social posts without manual capture every time the UI changes.",
    toolHref: "/screenshot",
    toolLabel: "Screenshot",
    featured: true,
  },
  {
    title: "Social share QA",
    description:
      "Confirm exactly how a page will look when shared to X, LinkedIn, or Slack — title, description, and image — before it goes live.",
    toolHref: "/og",
    toolLabel: "OG Preview",
    featured: true,
  },
  {
    title: "Core Web Vitals checks",
    description:
      "Measure LCP, TTFB, and load time against your targets in one request without spinning up a local Lighthouse run.",
    toolHref: "/performance",
    toolLabel: "Performance Metrics",
    featured: true,
  },
  {
    title: "AI / LLM ingestion",
    description:
      "Grab clean markdown, raw HTML, a screenshot, and an accessibility tree in a single call to feed a model, RAG pipeline, or summarization agent.",
    toolHref: "/snapshot",
    toolLabel: "Snapshot",
    featured: true,
  },
  {
    title: "Pre-launch QA",
    description:
      "Verify a page looks correct on both mobile and desktop before shipping — catch layout breaks without opening browser DevTools.",
    toolHref: "/compare",
    toolLabel: "Responsive Preview",
  },
  {
    title: "SEO audits",
    description:
      "Inspect title tags, meta descriptions, canonical URLs, and robots directives across any page to catch gaps before they hurt rankings.",
    toolHref: "/meta",
    toolLabel: "Meta Tag Audit",
  },
  {
    title: "Broken link sweeps",
    description:
      "Find every dead outbound or internal link on a page before users or search crawlers do, and prioritize which to fix first.",
    toolHref: "/links",
    toolLabel: "Link Checker",
  },
  {
    title: "Dark mode QA",
    description:
      "Catch unreadable text, invisible icons, and contrast failures in dark mode before they reach users — side by side with the light version.",
    toolHref: "/darkmode",
    toolLabel: "Dark Mode Preview",
  },
  {
    title: "Full page archives",
    description:
      "Capture the entire scrollable length of a page for compliance records, legal evidence, or historical documentation.",
    toolHref: "/fullpage",
    toolLabel: "Full-Page Screenshot",
  },
  {
    title: "Competitor research",
    description:
      "Get an AI-generated summary of how a competitor positions their product in under a minute — no need to read the whole homepage.",
    toolHref: "/summary",
    toolLabel: "Homepage Summary",
  },
  {
    title: "Visual change monitoring",
    description:
      "Snapshot your own or competitor pages on a schedule and diff the images to catch unexpected redesigns or content swaps early.",
    toolHref: "/screenshot",
    toolLabel: "Screenshot",
  },
  {
    title: "Catch missing OG images",
    description:
      "Audit pages that fall back to ugly default link previews so every shared URL looks intentional on social.",
    toolHref: "/og",
    toolLabel: "OG Preview",
  },
  {
    title: "Performance regression detection",
    description:
      "Compare load metrics before and after a deploy to surface regressions introduced by new code, assets, or third-party scripts.",
    toolHref: "/performance",
    toolLabel: "Performance Metrics",
  },
  {
    title: "Responsive bug triage",
    description:
      "Confirm whether a reported layout issue is mobile-only or affects all breakpoints — before spending time investigating.",
    toolHref: "/compare",
    toolLabel: "Responsive Preview",
  },
  {
    title: "Post-migration meta QA",
    description:
      "Verify title, description, canonical, and OG tags all survived a CMS or platform migration before re-submitting to search.",
    toolHref: "/meta",
    toolLabel: "Meta Tag Audit",
  },
  {
    title: "Post-migration link validation",
    description:
      "Catch internal and outbound links that broke after a domain change, CMS switch, or URL restructure.",
    toolHref: "/links",
    toolLabel: "Link Checker",
  },
  {
    title: "Brand consistency audits",
    description:
      "Extract the actual colors rendered on any page and confirm they match approved brand tokens — not just what's in the CSS variables.",
    toolHref: "/colors",
    toolLabel: "Color Palette",
  },
  {
    title: "Brand typography audits",
    description:
      "List every typeface, weight, and size in use on a page to confirm the team is only shipping approved fonts.",
    toolHref: "/fonts",
    toolLabel: "Font Inspector",
  },
  {
    title: "Client approval screenshots",
    description:
      "Share a single side-by-side image of mobile and desktop with stakeholders instead of asking them to resize their own browser.",
    toolHref: "/compare",
    toolLabel: "Responsive Preview",
  },
  {
    title: "Light/dark marketing screenshots",
    description:
      "Produce matching light and dark hero images for app stores, documentation sites, and product landing pages in one go.",
    toolHref: "/darkmode",
    toolLabel: "Dark Mode Preview",
  },
  {
    title: "Async design reviews",
    description:
      "Share the full scrollable page as a single image in a Slack thread or Figma comment so reviewers see everything in context.",
    toolHref: "/fullpage",
    toolLabel: "Full-Page Screenshot",
  },
  {
    title: "Pre-call lead qualification",
    description:
      "Summarize a prospect's homepage in seconds before a sales call to understand their positioning without reading every word.",
    toolHref: "/summary",
    toolLabel: "Homepage Summary",
  },
  {
    title: "Content calendar OG checks",
    description:
      "Validate Open Graph tags across a batch of upcoming blog posts and landing pages before they go live and get shared.",
    toolHref: "/og",
    toolLabel: "OG Preview",
  },
  {
    title: "Support ticket evidence",
    description:
      "Capture exactly what a customer sees at a URL and attach it directly to a bug report for faster triage.",
    toolHref: "/screenshot",
    toolLabel: "Screenshot",
  },
  {
    title: "Social + SEO in one pass",
    description:
      "Inspect OG and Twitter Card tags alongside core SEO meta tags so one audit covers both distribution channels.",
    toolHref: "/meta",
    toolLabel: "Meta Tag Audit",
  },
  {
    title: "Third-party embed impact",
    description:
      "Measure how chat widgets, analytics scripts, and ad embeds bloat load time and identify the heaviest offenders.",
    toolHref: "/performance",
    toolLabel: "Performance Metrics",
  },
  {
    title: "Accessibility tree review",
    description:
      "Inspect the full accessibility tree to find unlabeled controls, missing headings, and broken landmark structure.",
    toolHref: "/snapshot",
    toolLabel: "Snapshot",
  },
  {
    title: "Theme regression checks",
    description:
      "Compare light and dark screenshots after a CSS refactor to confirm you haven't introduced any visual regressions in either theme.",
    toolHref: "/darkmode",
    toolLabel: "Dark Mode Preview",
  },
  {
    title: "Docs link maintenance",
    description:
      "Keep documentation sites free of stale outbound URLs that erode reader trust and break reference chains.",
    toolHref: "/links",
    toolLabel: "Link Checker",
  },
  {
    title: "Design inspiration palette",
    description:
      "Pull the exact color palette from sites you admire to kick off a moodboard or design exploration without guessing hex values.",
    toolHref: "/colors",
    toolLabel: "Color Palette",
  },
  {
    title: "Font performance investigation",
    description:
      "Spot excessive font weights and variant files loaded on a page that are silently slowing down first paint.",
    toolHref: "/fonts",
    toolLabel: "Font Inspector",
  },
  {
    title: "Homepage messaging audit",
    description:
      "Check whether your own homepage communicates your core value proposition clearly — or buries the lead.",
    toolHref: "/summary",
    toolLabel: "Homepage Summary",
  },
  {
    title: "Before / after redesign snapshots",
    description:
      "Document the complete state of a page before a major redesign so you have a clean baseline for comparison.",
    toolHref: "/fullpage",
    toolLabel: "Full-Page Screenshot",
  },
  {
    title: "Accessibility color baseline",
    description:
      "Extract foreground and background colors from a page and feed them into a contrast checker as a first accessibility pass.",
    toolHref: "/colors",
    toolLabel: "Color Palette",
  },
  {
    title: "Competitive font research",
    description:
      "Identify the exact typefaces a competitor uses across their site to inform your own typography decisions.",
    toolHref: "/fonts",
    toolLabel: "Font Inspector",
  },
  {
    title: "One-call page archiving",
    description:
      "Capture a screenshot, raw HTML, clean markdown, and the accessibility tree together in a single API request for complete page records.",
    toolHref: "/snapshot",
    toolLabel: "Snapshot",
  },
];
