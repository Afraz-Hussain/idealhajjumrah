"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ChevronUp, CheckCircle2 } from "lucide-react";

// ⚠️ Apni real details yahan update kar lein
const CONTACT = {
  phone: "+92 300 0000000",
  phoneHref: "tel:+923000000000",
  email: "info@idealhajjumrah.com",
  address: "Office address, City, Pakistan",
};

// ATOL / IATA ya koi aur certificate logos — files /public/pics mein rakh kar yahan add karein
const TRUST_LOGOS = [
  // { src: "/pics/atol.png", alt: "ATOL Protected" },
  // { src: "/pics/iata.png", alt: "IATA Accredited" },
];

const SOCIALS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/923000000000",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z",
  },
  {
    label: "TikTok",
    href: "#",
    path: "M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2h-3.3v13.2a2.8 2.8 0 1 1-2-2.7V9.6a6.1 6.1 0 1 0 5.3 6.1V9.1a8 8 0 0 0 3.8 1.2V7a4.8 4.8 0 0 1 0-.3z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
  },
];

const columns = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "#" },
      { label: "Contact Us", href: "/contact" },
      { label: "Hajj 2027", href: "#" },
    ],
  },
  {
    title: "Umrah",
    links: [
      { label: "Umrah Packages", href: "#" },
      { label: "Ramadan Umrah", href: "#" },
      { label: "Family Umrah", href: "#" },
      { label: "Group Umrah", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // TODO: send `email` to your newsletter service here
    await new Promise((r) => setTimeout(r, 700));
    setStatus("done");
    setEmail("");
  };

  if (status === "done") {
    return (
      <p className="mt-4 flex items-center gap-2 rounded-xl bg-[#EEC84E]/10 px-4 py-3 text-sm font-medium text-[#EEC84E]">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        Thank you! You&apos;re subscribed.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      <label htmlFor="footer-email" className="sr-only">
        Your email
      </label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        autoComplete="email"
        className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#EEC84E] focus:bg-white/10 focus:ring-4 focus:ring-[#EEC84E]/10"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="h-12 w-full rounded-xl bg-[#EEC84E] text-sm font-bold uppercase tracking-[0.12em] text-[#012918] shadow-[0_10px_24px_-12px_rgba(238,200,78,0.6)] transition-colors hover:bg-[#F5D46E] disabled:opacity-70"
      >
        {status === "sending" ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}

export default function Footer() {

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-[#012918] text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EEC84E]/60 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-8 pt-14 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-3">
            <Link href="/" aria-label="Ideal Hajj and Umrah homepage" className="inline-block">
              <Image
                src="/pics/logo.png"
                alt="Ideal Hajj & Umrah logo"
                width={180}
                height={64}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60">
              Your trusted partner for a spiritual, comfortable and well-organised Hajj &amp;
              Umrah — guiding you at every step of the journey.
            </p>

            <ul className="mt-5 space-y-3 text-[15px]">
              <li>
                <a href={CONTACT.phoneHref} className="inline-flex items-center gap-3 text-white/80 transition-colors hover:text-[#EEC84E]">
                  <Phone className="h-4 w-4 text-[#EEC84E]" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-3 text-white/80 transition-colors hover:text-[#EEC84E]">
                  <Mail className="h-4 w-4 text-[#EEC84E]" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EEC84E]" />
                {CONTACT.address}
              </li>
            </ul>

            {TRUST_LOGOS.length > 0 && (
              <div className="mt-6 flex items-center gap-5">
                {TRUST_LOGOS.map((logo) => (
                  <Image
                    key={logo.src}
                    src={logo.src}
                    alt={logo.alt}
                    width={80}
                    height={64}
                    className="h-14 w-auto object-contain"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#EEC84E]">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[15px] text-white/60 transition-colors hover:text-[#EEC84E]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-3 lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#EEC84E]">
              Stay Updated
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-white/60">
              Get Hajj &amp; Umrah offers and travel tips.
            </p>
            <Newsletter />

            <div className="mt-6 flex flex-wrap gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#EEC84E] hover:bg-[#EEC84E] hover:text-[#012918]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-white/45">© 2027
           Ideal Hajj &amp; Umrah. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/45 transition-colors hover:text-[#EEC84E]"
          >
            Back to top
            <ChevronUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}