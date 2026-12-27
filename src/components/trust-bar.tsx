import { Clock, MapPinned, MessageCircleMore, Shirt } from "lucide-react";

const items = [
  { icon: Shirt, title: "All types of clothes", text: "Everyday to festive" },
  { icon: MapPinned, title: "Easy to reach", text: "On Bhopal Road (AH-47)" },
  { icon: MessageCircleMore, title: "Quick WhatsApp replies", text: "Ask about stock before you visit" },
  { icon: Clock, title: "Walk-in friendly", text: "Shop at your own pace" },
];

export default function TrustBar() {
  return (
    <section aria-label="Store highlights" className="border-y border-navy/10 bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold text-navy">{title}</span>
              <span className="block text-sm text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
