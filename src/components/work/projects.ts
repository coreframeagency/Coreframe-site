export type BeforeAfterRow = {
  before: string;
  after: string;
  highlight: string;
};

export type BeforeAfter = {
  rows: [BeforeAfterRow, BeforeAfterRow, BeforeAfterRow];
};

export type Project = {
  id: string;
  name: string;
  url: string | null;
  category: string;
  tag: string;
  year: string;
  headline: string;
  problem: string;
  built: string;
  result: string;
  status?: "in-development";
  beforeAfter?: BeforeAfter;
};

export const PROJECT_BEFORE_AFTER_BY_HOST: Record<string, BeforeAfter> = {
  "epiccampus.live": {
    rows: [
      {
        before: "Manual enrolment via WhatsApp",
        after: "Automated student portal with payments",
        highlight: "Automated",
      },
      {
        before: "No CMS — changes needed a developer",
        after: "Full CMS — owner controls everything",
        highlight: "Full CMS",
      },
      {
        before: "Zero visibility on revenue or students",
        after: "Live dashboard with real-time data",
        highlight: "Live",
      },
    ],
  },
  "raicurujp.com": {
    rows: [
      {
        before: "Paper-based logistics tracking",
        after: "Full digital logistics platform",
        highlight: "Full digital",
      },
      {
        before: "No digital client interface",
        after: "Client portal with live tracking",
        highlight: "live tracking",
      },
      {
        before: "Manual quote and booking process",
        after: "Automated quote and booking system",
        highlight: "Automated",
      },
    ],
  },
  "abeyskitchen.com": {
    rows: [
      {
        before: "No online ordering",
        after: "Full e-commerce stack live",
        highlight: "Full e-commerce",
      },
      {
        before: "Manual inventory tracking",
        after: "Automated inventory management",
        highlight: "Automated",
      },
      {
        before: "No customer data or analytics",
        after: "Customer analytics and order history",
        highlight: "Customer",
      },
    ],
  },
};

export function getProjectBeforeAfter(project: Project): BeforeAfter | null {
  if (project.beforeAfter) return project.beforeAfter;
  if (!project.url) return null;
  try {
    const host = new URL(project.url).hostname.replace(/^www\./, "");
    return PROJECT_BEFORE_AFTER_BY_HOST[host] ?? null;
  } catch {
    return null;
  }
}

export const PROJECTS: Project[] = [
  {
    id: "ajplink",
    name: "ajplink.com",
    url: "https://ajplink.com",
    category: "Recruitment Platform",
    tag: "RECRUITMENT PLATFORM",
    year: "2026",
    headline:
      "A recruitment workflow platform that moves skilled workers from Asia to Japanese employers under the SSW visa system — one shared case from first profile to arrival.",
    problem:
      "Japan SSW hiring ran on scattered emails and spreadsheets across four parties who never saw the same record. Employers had no way to verify a candidate before the interview.",
    built:
      "Multi-tenant platform for employers, candidates, sending organisations, and support partners. Verified profiles, matching across 16 SSW categories, in-platform interviews, COE tracking, and a 6-language interface.",
    result:
      "One system that carries a hire from candidate profile to arrival in Japan — live in production and operated by us.",
    beforeAfter: {
      rows: [
        {
          before: "Recruitment over email and spreadsheets",
          after: "One shared case for all four parties",
          highlight: "One shared case",
        },
        {
          before: "Unverified CVs sent to employers",
          after: "Documents verified before any employer sees a profile",
          highlight: "verified",
        },
        {
          before: "Single-language paperwork",
          after: "Full interface in 6 languages",
          highlight: "6 languages",
        },
      ],
    },
  },
  {
    id: "janath-cargo",
    name: "Janath Cargo",
    url: null,
    category: "Logistics",
    tag: "LOGISTICS SYSTEM",
    year: "2026",
    headline:
      "A full management system for a door-to-door cargo company shipping from Israel to Sri Lanka and the Philippines.",
    problem:
      "Bookings, shipment status and customer updates ran through phone calls and chat threads, with no single record for the owner, staff or customer.",
    built:
      "Public website with client sign-up, then a management system with separate owner, staff and customer portals, route selection per shipment, and shipment tracking.",
    result:
      "Phase 1 — website and client sign-up — is in build. The full management system follows.",
    status: "in-development",
  },
  {
    id: "watercenter",
    name: "watercenter.live",
    url: "https://watercenter.live",
    category: "Operations System",
    tag: "CALL DESK / INVENTORY",
    year: "2026",
    headline:
      "A call desk tool with a full inventory system for a water pump business — every call, product and quotation in one place.",
    problem:
      "Calls, stock and quotations lived in separate places across branches, so agents had to hunt for product details while the customer waited on the line.",
    built:
      "Call desk for logging and handling enquiries, full inventory with product brochures, quotation builder, and branch records for Colombo and Kurunegala.",
    result:
      "Agents answer, check stock and quote from one system, across every branch.",
  },
  {
    id: "epicceylon",
    name: "epicceylon.live",
    url: "https://epicceylon.live",
    category: "Recruitment",
    tag: "RECRUITMENT / JAPAN",
    year: "2026",
    headline:
      "Web presence for a sending organisation that trains and places Sri Lankan workers with Japanese employers under the SSW programme.",
    problem:
      "Japanese companies and support organisations needed a clear, credible point of contact before taking a first meeting.",
    built:
      "Website covering the organisation, its training-to-placement process and the fields it places workers in, built to work alongside ajplink.com.",
    result:
      "A credible first stop for Japanese partners, linked to the recruitment platform behind it.",
  },
  {
    id: "oak-and-stone",
    name: "Oak and Stone",
    url: null,
    category: "Real Estate",
    tag: "REAL ESTATE / CONTRACTOR",
    year: "2026",
    headline: "Web presence for a real estate contractor — projects, services and enquiries as one system.",
    problem:
      "The business needed a professional presence that shows completed work and turns visitors into enquiries.",
    built:
      "Website with project showcase, service pages and an enquiry flow.",
    result: "A single place for clients to see the work and start a conversation.",
  },
  {
    id: "emerald-key",
    name: "Emerald Key",
    url: null,
    category: "Real Estate",
    tag: "REAL ESTATE / BRAND",
    year: "2026",
    headline:
      "Property listing pages and print-ready brochures for a real estate brand — every listing presented the same way, online and on paper.",
    problem:
      "Each property was presented differently, with no consistent page or brochure to send buyers.",
    built:
      "Listing page system for properties for sale, with matching PDF brochures generated from the same content.",
    result: "One consistent format for every listing, ready to share with buyers in minutes.",
  },
  {
    id: "epiccampus",
    name: "epiccampus.live",
    url: "https://epiccampus.live",
    category: "Education Platform",
    tag: "EDUCATION PLATFORM",
    year: "2025",
    headline:
      "A full campus taken entirely digital. Learning management, CMS, student portals, accounts, payments, and business operations unified into one system.",
    problem:
      "The campus ran entirely on manual processes — enrolment via WhatsApp, no CMS, no visibility on revenue or student data.",
    built:
      "Full-stack education platform with LMS, automated student portal, payment integration, CMS for staff, and a live operations dashboard.",
    result: "Every campus process digitised and operating as one connected system.",
  },
  {
    id: "kidneypartner",
    name: "kidneypartner.online",
    url: "https://kidneypartner.online",
    category: "Medical System",
    tag: "MEDICAL SYSTEM",
    year: "2025",
    headline:
      "A system built to facilitate kidney paired donation — a practice used in developed countries to match incompatible donor-recipient pairs with compatible ones across a network.",
    problem:
      "No digital infrastructure existed locally to manage paired donation matching. The process was entirely manual and inaccessible.",
    built:
      "A paired donation matching system with donor and recipient management, compatibility logic, and case tracking.",
    result:
      "A working medical infrastructure system for a practice previously unavailable in the region.",
    status: "in-development",
  },
  {
    id: "raicurujp",
    name: "raicurujp.com",
    url: "https://raicurujp.com",
    category: "Logistics",
    tag: "LOGISTICS",
    year: "2026",
    headline:
      "Full design and build for a Japanese logistics company. Our first international client — brand, interface, and system delivered end to end.",
    problem:
      "The company had no digital presence and needed a full web system built to Japanese market standards.",
    built:
      "Complete brand identity, full website design and build, bilingual-ready interface, and logistics service architecture.",
    result:
      "A production-ready digital presence for an international logistics operation.",
  },
  {
    id: "abeys-kitchen",
    name: "Abeys Kitchen",
    url: "https://abeyskitchen.com",
    category: "E-Commerce",
    tag: "E-COMMERCE",
    year: "2024",
    headline:
      "A full-stack storefront built to convert, manage inventory, and scale.",
    problem:
      "The client needed a complete e-commerce system — not just a storefront. Inventory management, order tracking, and a conversion-optimised UI were all required from day one.",
    built:
      "Full-stack e-commerce platform with custom product management, cart system, order flow, and mobile-first storefront design.",
    result:
      "A scalable storefront that handles the full commerce loop from browse to fulfilment.",
  },
  {
    id: "kiefdot",
    name: "Kiefdot",
    url: "https://kiefdot.com",
    category: "Brand & Web",
    tag: "BRAND & WEB",
    year: "2024",
    headline: "Brand identity and web presence crafted as one cohesive system.",
    problem:
      "The client had no consistent brand identity or web presence. Everything needed to be built from scratch — mark, palette, type, and site.",
    built:
      "Full brand system including logo mark, color palette, typography, and a website that expresses the identity across every touchpoint.",
    result:
      "A unified brand and web presence that positioned the client with authority in their market.",
  },
  {
    id: "epicielts",
    name: "EpicIELTS",
    url: "https://epicielts.live",
    category: "Education / AI",
    tag: "EDUCATION / AI",
    year: "2025",
    headline:
      "An AI-integrated learning platform designed for real student outcomes.",
    problem:
      "Students needed structured IELTS preparation with intelligent feedback — not just static content. The platform had to adapt and respond to each learner.",
    built:
      "Education platform with AI-powered practice modules, performance tracking, and a clean learning interface optimised for focus.",
    result:
      "A live platform serving students with measurable improvements in test preparation efficiency.",
  },
  {
    id: "eduai",
    name: "EduAI",
    url: null,
    category: "Education / AI",
    tag: "EDUCATION / AI",
    year: "2025",
    headline: "An AI-integrated education platform built for scale.",
    problem:
      "The client needed an education platform that could handle AI-driven content delivery at scale, with a clean interface students would actually use.",
    built:
      "Full education platform with AI content integration, student dashboards, progress tracking, and admin controls.",
    result:
      "A scalable education system ready for growth with AI at its core.",
  },
];

export const PROJECT_REVEAL_DELAYS = [0, 100, 200, 300, 400, 500, 600, 700] as const;
