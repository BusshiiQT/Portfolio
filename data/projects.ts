export type Project = {
  title: string;
  slug: string;
  summary: string;
  tagline?: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;        // Thumbnail for cards
  imageAlt?: string;
  images?: string[];     // Gallery images for project page
};

// Retained for existing /projects routes during the redesign.
export const legacyProjects: Project[] = [
  {
    title: "NeighborLink",
    slug: "neighborlink",
    summary:
      "A full-stack web app for browsing local listings, viewing details, and messaging sellers, with optional AI tools that run in demo mode on the live site.",
    highlights: [
      "AI price, listing, and reply suggestions, with a labeled demo mode when no model is connected.",
      "Direct messaging between buyers and sellers.",
      "Responsive UI with modern Tailwind components."
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Vercel", "OpenAI API"],
    liveUrl: "https://neighborlink-gules.vercel.app",
    repoUrl: "https://github.com/BusshiiQT/Neighborlink",
    image: "/images/neighborlink-1.png",
    images: [
      "/images/neighborlink-1.png",
      "/images/neighborlink-2.png",
      "/images/neighborlink-3.png"
    ]
  },

  {
    title: "PetCare Hub",
    slug: "petcare-hub",
    summary:
      "A full-stack pet care booking platform connecting pet owners with service providers, featuring real-time availability validation and secure booking workflows.",
    highlights: [
      "Server-side provider availability validation.",
      "Conflict-safe booking with overlap prevention.",
      "Role-based dashboards for owners and providers."
    ],
    tech: [
      "Next.js (App Router)",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Vercel"
    ],
    liveUrl: "https://petcare-hub-gilt.vercel.app",
    repoUrl: "https://github.com/BusshiiQT/petcare-hub",
    image: "/images/petcare-hub1.png",
    images: [
      "/images/petcare-hub1.png",
      "/images/petcare-hub2.png",
      "/images/petcare-hub3.png",
      "/images/petcare-hub4.png",
      "/images/petcare-hub5.png",
      "/images/petcare-hub6.png",
      "/images/petcare-hub7.png",
    ]
  },

  {
    title: "Personal CRM",
    slug: "personal-crm",
    summary:
      "A 'Notion + Contacts' style app for managing professional relationships — demonstrating data modeling, secure auth, and accessible UI design.",
    highlights: [
      "Custom Supabase Row-Level Security for data privacy.",
      "Dynamic contact dashboard with search and tagging.",
      "Accessible, minimal UI powered by Tailwind v4."
    ],
    tech: [
      "Next.js 15 (App Router)",
      "TypeScript",
      "Tailwind v4",
      "Supabase",
      "Vercel"
    ],
    liveUrl: "https://personal-crm-phi.vercel.app",
    repoUrl: "https://github.com/BusshiiQT/Personal-CRM",
    image: "/images/personal-crm-1.png",
    images: [
      "/images/personal-crm-1.png",
      "/images/personal-crm-2.png"
    ]
  },

  {
    title: "WatchWise",
    slug: "watchwise",
    summary:
      "A social movie-tracking web app where users can log films, rate them, and share reviews in a live social feed.",
    highlights: [
      "Authentication and watchlists.",
      "Social feed with emoji reactions and comment threads."
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "TMDB API", "Vercel"],
    liveUrl: "https://watch-wise-7t72.vercel.app",
    repoUrl: "https://github.com/BusshiiQT/WatchWise",
    image: "/images/watchwise-1.png",
    images: [
      "/images/watchwise-1.png",
      "/images/watchwise-2.png",
      "/images/watchwise-3.png",
      "/images/watchwise-4.png",
      "/images/watchwise-5.png",
      "/images/watchwise-6.png"
    ]
  },

];

// Active homepage selection. Legacy case-study claims stay off the homepage.
const petCare = legacyProjects.find((project) => project.slug === "petcare-hub")!;
const neighborLink = legacyProjects.find((project) => project.slug === "neighborlink")!;

export const projects: Project[] = [
  {
    title: petCare.title,
    slug: petCare.slug,
    summary: "A pet care booking platform connecting owners with service providers, with availability validation and conflict-safe booking workflows.",
    highlights: petCare.highlights,
    tech: petCare.tech,
    liveUrl: petCare.liveUrl,
    repoUrl: petCare.repoUrl,
    image: "/images/petcare-hub-featured.png",
    imageAlt: "PetCare Hub homepage with pet service booking options and provider previews",
  },
  {
    title: "GigMate",
    slug: "gigmate",
    liveUrl: "https://gigmate-six.vercel.app",
    repoUrl: "https://github.com/BusshiiQT/Gigmate.git",
    tagline: "Know what you actually earned.",
    summary: "A gig-work earnings tracker focused on turning income, mileage, expenses, and tax estimates into a clearer picture of real take-home pay.",
    highlights: ["Earnings tracking", "Mileage deductions", "Estimated tax reserve", "Take-home calculations", "Dashboard charts"],
    tech: ["Next.js", "TypeScript", "Supabase", "Recharts"],
    image: "/images/gigmate-dashboard.png",
    imageAlt: "GigMate dashboard showing estimated take-home pay, earnings, tax reserve, and profit trend",
  },
  {
    title: neighborLink.title,
    slug: neighborLink.slug,
    summary: "A local marketplace for browsing listings and messaging sellers. It includes AI tools for pricing, listing text, and reply suggestions, which run in demo mode on the live site.",
    highlights: neighborLink.highlights,
    tech: neighborLink.tech,
    liveUrl: neighborLink.liveUrl,
    repoUrl: neighborLink.repoUrl,
    image: "/images/neighborlink-featured.png",
    imageAlt: "NeighborLink project preview with marketplace search filters and local listings",
  },
];
