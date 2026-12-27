"use client";

import { useState, type FormEvent } from "react";
import { Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import InstagramIcon from "@/components/instagram-icon";
import { business, whatsappLink } from "@/lib/business";

const fieldClass =
  "mt-2 w-full rounded-md border border-navy/15 bg-white px-4 py-3 text-ink text-base placeholder:text-muted/70 transition focus:border-navy focus:outline-none focus:ring-4 focus:ring-gold/30";

export default function Contact() {
  const [form, setForm] = useState({ name: "", contact: "", message: "" });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = `Hello ${business.name}, I am ${form.name} (${form.contact}). ${form.message}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <section aria-labelledby="cta-heading" className="bg-gold">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 id="cta-heading" className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Ready to find your next outfit?
            </h2>
            <p className="mt-2 text-white/90">Message us on WhatsApp and we will help you with stock and sizes.</p>
          </div>
          <a
            href={whatsappLink("Hello, I would like to know about the clothes available at CHEEPA VASTRALAY RAJDHANI COLLECTION.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-navy-600"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-14 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16 lg:px-8">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">Contact</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">Visit or get in touch</h2>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 size-6 shrink-0 text-gold-600" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-navy">Store address</span>
                  <span className="block text-muted">
                    {business.addressLines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </span>
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:text-navy-600">
                    Open in Google Maps
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 size-6 shrink-0 text-gold-600" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-navy">Phone / WhatsApp</span>
                  <a href={business.phoneHref} className="text-muted hover:text-navy">{business.phoneDisplay}</a>
                </span>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-6 shrink-0 text-gold-600" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-navy">Opening hours</span>
                  <span className="text-muted">{business.hoursNote}</span>
                </span>
              </li>
              <li className="flex gap-4">
                <InstagramIcon className="mt-1 size-6 shrink-0 text-gold-600" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-navy">Instagram</span>
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-navy">
                    See our location page and customer posts
                  </a>
                </span>
              </li>
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-md border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 sm:p-10 lg:col-span-3"
            aria-describedby="form-help"
          >
            <h3 className="font-heading text-xl font-semibold text-navy">Send us a message</h3>
            <p id="form-help" className="mt-1 text-sm text-muted">
              This opens WhatsApp with your message ready to send.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-navy">Full name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-navy">Phone or email</span>
                <input
                  required
                  name="contact"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  placeholder="+91 00000 00000"
                  className={fieldClass}
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="text-sm font-semibold text-navy">Message</span>
              <textarea
                required
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us what you are looking for, e.g. kids’ school uniforms, sizes available…"
                className={`${fieldClass} resize-y`}
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-gold-600 hover:shadow-lg sm:w-auto"
            >
              <Send className="size-4" aria-hidden="true" />
              Send via WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
