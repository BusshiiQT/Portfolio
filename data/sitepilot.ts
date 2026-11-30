import type { Project } from "./projects";

export const sitePilotPath = "/projects/sitepilot";

export const sitePilotScreenshots = {
  report: {
    src: "/images/sitepilot/02-diagnostic-report.webp",
    width: 1420,
    height: 1680,
    alt: "SitePilot report showing two pages checked, two confirmed issues, and a recommendation to fix the broken Contact link",
  },
  scan: {
    src: "/images/sitepilot/01-scan-entry.webp",
    width: 2880,
    height: 1696,
    alt: "Website scan form filled in with the fictional Cedar Lane Studio website",
  },
  evidence: {
    src: "/images/sitepilot/03-finding-evidence.webp",
    width: 1308,
    height: 936,
    alt: "Expanded scan evidence showing a missing title, an HTTP 200 for About, and an HTTP 404 for Contact",
  },
};

export const sitePilot = {
  title: "SitePilot",
  slug: "sitepilot",
  tagline: "Website diagnostics and guided repair",
  summary: "An independently developed commercial SaaS in active development. SitePilot checks small-business websites and turns observed failures into clear findings and next steps.",
  highlights: [],
  tech: ["Next.js", "TypeScript", "Node.js", "WordPress", "MariaDB"],
  repoUrl: "https://github.com/BusshiiQT/sitepilot-showcase",
  image: sitePilotScreenshots.report.src,
  imageAlt: sitePilotScreenshots.report.alt,
} satisfies Project;
