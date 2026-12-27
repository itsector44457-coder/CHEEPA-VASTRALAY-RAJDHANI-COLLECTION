import { Clock, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/business";

export default function TopBar() {
  return (
    <div className="bg-navy text-white/85">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2.5 text-xs sm:flex-row sm:px-6 lg:px-8">
        <p className="flex items-center gap-2">
          <MapPin className="size-3.5 text-gold" aria-hidden="true" />
          Sada Colony, Vijaypur · Bhopal Road (AH-47)
        </p>
        <div className="flex items-center gap-5">
          <a href={business.phoneHref} className="flex items-center gap-2 hover:text-gold">
            <Phone className="size-3.5 text-gold" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
          <span className="hidden items-center gap-2 md:flex">
            <Clock className="size-3.5 text-gold" aria-hidden="true" />
            Call or WhatsApp for timings
          </span>
        </div>
      </div>
    </div>
  );
}
