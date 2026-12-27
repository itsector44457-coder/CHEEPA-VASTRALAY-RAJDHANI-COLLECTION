import { business } from "@/lib/business";

// Public site URL. Set NEXT_PUBLIC_SITE_URL in the hosting settings when a custom domain is added.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cheepa-vastralay-rajdhani-collectio.vercel.app").replace(/\/$/, "");

export const seo = {
  title: `${business.name} | Clothing Store in Sada Colony, Vijaypur`,
  description:
    "CHEEPA VASTRALAY RAJDHANI COLLECTION is a clothing store in Sada Colony, Vijaypur (Raghogarh-Vijaypur, Guna) on Bhopal Road. Men’s, women’s and kids’ wear, all types of clothes under one roof. Call or WhatsApp +91 89591 08511.",
  keywords: [
    "clothing store Vijaypur",
    "clothes shop Vijaypur",
    "clothing store Sada Colony",
    "clothes shop Raghogarh Vijaypur",
    "clothing store Guna",
    "clothes shop Bhopal Road Guna",
    "men's wear Vijaypur",
    "women's wear Vijaypur",
    "kids wear Vijaypur",
    "readymade garments Vijaypur",
    "kapde ki dukan Vijaypur",
    "kapde ki dukan Raghogarh",
    "garments shop Guna Madhya Pradesh",
    "CHEEPA VASTRALAY",
    "RAJDHANI COLLECTION",
  ],
};

export const faqs = [
  {
    q: "Where is CHEEPA VASTRALAY RAJDHANI COLLECTION located?",
    a: "We are at M.I.G 08, Sada Colony, Vijaipur, Raghogarh-Vijaypur, Guna District, Madhya Pradesh 473226. We are on Bhopal Road (AH-47), next to Reliance Smart Point.",
  },
  {
    q: "What kind of clothes do you sell?",
    a: "We sell all types of clothes for men, women and kids, from everyday wear to festive outfits, all under one roof.",
  },
  {
    q: "How can I check whether an item is in stock?",
    a: `Message us on WhatsApp at ${business.phoneDisplay} with the item you are looking for, and we will confirm stock and sizes before you visit.`,
  },
  {
    q: "What are your opening hours?",
    a: "Our timings are not published online. Please call or WhatsApp us at " + business.phoneDisplay + " to confirm today’s opening hours.",
  },
];

export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ClothingStore",
        "@id": `${siteUrl}/#store`,
        name: business.name,
        alternateName: ["CHEEPA VASTRALAY", "Cheepa Vastralay Rajdhani"],
        url: siteUrl,
        description: seo.description,
        telephone: "+918959108511",
        image: `${siteUrl}/images/hero.jpg`,
        sameAs: [business.instagramUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: "M.I.G 08, Sada Colony, Bhopal Road (AH-47)",
          addressLocality: "Vijaypur",
          addressRegion: "Madhya Pradesh",
          postalCode: "473226",
          addressCountry: "IN",
        },
        areaServed: ["Vijaypur", "Raghogarh-Vijaypur", "Guna", "Madhya Pradesh"],
        hasMap: business.mapsUrl,
        makesOffer: [
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Men's wear" } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Women's wear" } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Kids' wear" } },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: business.name,
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
