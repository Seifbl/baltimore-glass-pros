import { PHONE, BUSINESS_NAME, DOMAIN } from "./constants";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": DOMAIN,
    name: BUSINESS_NAME,
    description:
      "Emergency board-up and storefront glass repair in Baltimore, MD. 24/7 service for break-ins, vandalism, storm damage, and commercial glass emergencies.",
    url: DOMAIN,
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Baltimore",
      addressRegion: "MD",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 39.2904,
      longitude: -76.6122,
    },
    areaServed: [
      { "@type": "City", name: "Baltimore" },
      { "@type": "City", name: "Towson" },
      { "@type": "City", name: "Essex" },
      { "@type": "City", name: "Dundalk" },
      { "@type": "City", name: "Catonsville" },
      { "@type": "City", name: "Owings Mills" },
      { "@type": "City", name: "Parkville" },
      { "@type": "City", name: "Randallstown" },
      { "@type": "City", name: "Glen Burnie" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    priceRange: "$$",
    image: `${DOMAIN}/images/emergency-board-up-technician-baltimore.jpeg`,
    sameAs: [],
  };
}

export function getServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Emergency Board-Up and Storefront Glass Repair",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_NAME,
      telephone: PHONE,
    },
    areaServed: {
      "@type": "City",
      name: "Baltimore",
      "@id": "https://en.wikipedia.org/wiki/Baltimore",
    },
    description:
      "24/7 emergency board-up service and storefront glass repair for commercial properties in Baltimore, MD and surrounding areas.",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      areaServed: {
        "@type": "State",
        name: "Maryland",
      },
    },
  };
}

export function getFAQSchema(
  faqs: { q: string; a: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
