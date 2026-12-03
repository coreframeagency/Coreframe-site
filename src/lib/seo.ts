/** Single source for search-facing copy and structured data. */
export const SITE_URL = "https://coreframe.agency";
export const SITE_NAME = "COREFRAME";
export const EMAIL = "coreframeagency@gmail.com";

export const DEFAULT_TITLE =
  "COREFRAME — Custom Software & Web Development Agency in Sri Lanka";
export const DEFAULT_DESCRIPTION =
  "COREFRAME builds custom systems for businesses: web apps, client portals, e-commerce, internal tools and websites. Full-stack development from Sri Lanka, for clients worldwide.";

export const KEYWORDS = [
  "COREFRAME",
  "coreframe agency",
  "custom software development Sri Lanka",
  "custom system development",
  "web development agency Sri Lanka",
  "web development company Colombo",
  "web app development",
  "client portal development",
  "custom CRM",
  "inventory management system",
  "e-commerce development Sri Lanka",
  "internal tools and automation",
  "full-stack development agency",
];

const SAME_AS = ["https://instagram.com/coreframe.agency", "https://facebook.com/coreframe.agency"];

const SERVICES = [
  "Custom system development",
  "Web app and SaaS development",
  "Client and staff portals",
  "E-commerce systems",
  "Internal tools and automations",
  "Websites",
  "Brand and web design",
];

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["coreframe.", "Coreframe Agency"],
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/og-image.png`,
      email: EMAIL,
      description: DEFAULT_DESCRIPTION,
      slogan: "Systems / Strategy / Design",
      address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
      areaServed: ["Sri Lanka", "Japan", "Worldwide"],
      sameAs: SAME_AS,
      knowsAbout: SERVICES,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Development services",
        itemListElement: SERVICES.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
