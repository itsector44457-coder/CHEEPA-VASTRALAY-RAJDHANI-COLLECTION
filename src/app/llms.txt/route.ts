import { business } from "@/lib/business";
import { faqs, siteUrl } from "@/lib/site";

// Plain-text summary for AI assistants and crawlers (see llmstxt.org).
export function GET() {
  const body = `# ${business.name}

> Clothing store in Sada Colony, Vijaypur (Raghogarh-Vijaypur, Guna district, Madhya Pradesh). Sells all types of clothes for men, women and kids on Bhopal Road (AH-47).

## Store details
- Name: ${business.name}
- Address: ${business.addressLines.join(", ")}
- Landmark: ${business.landmark}
- Phone / WhatsApp: ${business.phoneDisplay}
- WhatsApp: https://wa.me/${business.whatsappNumber}
- Website: ${siteUrl}/
- Google Maps: ${business.mapsUrl}
- Instagram: ${business.instagramUrl}
- Opening hours: not published online. Call or WhatsApp to confirm.

## Products
- Men's wear
- Women's wear
- Kids' wear

## Frequently asked questions
${faqs.map((f) => `- ${f.q} ${f.a}`).join("\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
