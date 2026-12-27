import { MessageSquare, Phone } from "lucide-react";
import { business, whatsappLink } from "@/lib/business";

function WhatsAppGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.69-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.55.12-.16.25-.63.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.37 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

const buttonClass =
  "flex size-14 items-center justify-center rounded-full text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60";

// Floating quick-contact buttons: WhatsApp, phone call and SMS message.
export default function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-3">
      <a
        href={whatsappLink("Hello, I would like to know more about CHEEPA VASTRALAY RAJDHANI COLLECTION.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
        className={`${buttonClass} bg-[#25D366]`}
      >
        <WhatsAppGlyph className="size-7" />
      </a>
      <a href={business.phoneHref} aria-label={`Call ${business.phoneDisplay}`} title="Call us" className={`${buttonClass} bg-navy`}>
        <Phone className="size-6" aria-hidden="true" />
      </a>
      <a
        href={`sms:+${business.whatsappNumber}`}
        aria-label={`Send a text message to ${business.phoneDisplay}`}
        title="Send message"
        className={`${buttonClass} bg-gold text-white`}
      >
        <MessageSquare className="size-6" aria-hidden="true" />
      </a>
    </div>
  );
}
