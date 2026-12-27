import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/400-italic.css";
import "./globals.css";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: `${business.name} | Clothing Store in Sada Colony, Vijaypur`,
  description: `${business.tagline} Find us at ${business.addressLines[0]}, ${business.addressLines[1]}, ${business.addressLines[2]}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
