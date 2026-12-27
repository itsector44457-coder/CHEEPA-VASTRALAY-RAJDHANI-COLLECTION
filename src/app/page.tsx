import Navbar from "@/components/navbar";
import TopBar from "@/components/top-bar";
import Hero from "@/components/hero";
import Offerings from "@/components/offerings";
import ValueAdded from "@/components/value-added";
import Store from "@/components/store";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import { SlideshowProvider } from "@/components/slideshow";
import SectionDivider from "@/components/section-divider";
import FloatingContact from "@/components/floating-contact";
import Faq from "@/components/faq";
import { structuredData } from "@/lib/site";

export default function Home() {
  return (
    <SlideshowProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <TopBar />
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Offerings />
        <SectionDivider />
        <ValueAdded />
        <SectionDivider />
        <Store />
        <SectionDivider />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </SlideshowProvider>
  );
}
