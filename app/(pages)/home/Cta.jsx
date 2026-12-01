"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { Phone, ArrowRight, ShieldCheck, BadgeCheck, Headphones, Check } from "lucide-react";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700", "800"], display: "swap" });

/* TODO: apna number yahan daal do — WhatsApp: country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447700000000";
const PHONE_DISPLAY = "+44 7700 000000";
const PHONE_TEL = "+447700000000";

/* Each topic pre-fills a different WhatsApp message */
const topics = [
  {
    id: "umrah",
    label: "Umrah packages",
    message: "Assalamu Alaikum! I would like to enquire about your Umrah packages.",
  },
  {
    id: "hajj",
    label: "Hajj packages",
    message: "Assalamu Alaikum! I would like to enquire about your Hajj packages.",
  },
  {
    id: "visa",
    label: "Visa help",
    message: "Assalamu Alaikum! I need some help with my Umrah / Hajj visa.",
  },
  {
    id: "custom",
    label: "Custom package",
    message: "Assalamu Alaikum! I would like a custom Hajj / Umrah package planned for my family.",
  },
];

const trust = [
  { icon: ShieldCheck, text: "ATOL & IATA certified" },
  { icon: BadgeCheck, text: "No hidden fees" },
  { icon: Headphones, text: "Free consultation" },
];

function WhatsAppIcon({ className = "" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* position:fixed stops working if any parent has a transform/filter (common with
   page-transition or animation wrappers). Detect that so we can fall back to JS. */
function fixedIsBroken(el) {
  for (let n = el.parentElement; n && n !== document.documentElement; n = n.parentElement) {
    const cs = getComputedStyle(n);
    if (
      cs.transform !== "none" ||
      cs.filter !== "none" ||
      cs.perspective !== "none" ||
      (cs.backdropFilter && cs.backdropFilter !== "none") ||
      /transform|filter|perspective/.test(cs.willChange) ||
      /paint|layout|strict|content/.test(cs.contain)
    ) {
      return true;
    }
  }
  return false;
}

export default function CTASection() {
  const [topicId, setTopicId] = useState(topics[0].id);
  const topic = topics.find((t) => t.id === topicId);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(topic.message)}`;

  /* Fixed background photo */
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const [jsFixed, setJsFixed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !fixedIsBroken(section)) return; // plain CSS fixed works — nothing to do

    setJsFixed(true);
    let frame = null;
    const update = () => {
      frame = null;
      const bg = bgRef.current;
      if (!bg) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return; // off screen
      bg.style.transform = `translate3d(0, ${-rect.top}px, 0)`; // keep photo pinned to the screen
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (jsFixed) requestAnimationFrame(() => window.dispatchEvent(new Event("scroll")));
  }, [jsFixed]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden py-12 [clip-path:inset(0)] lg:py-16"
    >
      {/* Fixed photo: stays still while the page scrolls over it.
          clip-path on the section keeps it inside this section only (works on iPhone too). */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className={`pointer-events-none -z-20 h-screen ${
          jsFixed ? "absolute left-0 top-0 w-full will-change-transform" : "fixed inset-x-0 top-0"
        }`}
        style={{ height: "100lvh" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pics/hajj4.jpg" alt="" className="h-full w-full object-cover" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#002A1B]/90 via-[#00422A]/75 to-[#002A1B]/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(238,199,76,0.18),transparent_55%)]"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EEC74C]/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#EEC74C]/60 to-transparent" />

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* ── Left: message ── */}
        <div className="text-center lg:text-left">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#EEC74C] backdrop-blur-sm">
            Book your sacred journey
          </span>

          <h2
            className={`${playfair.className} mt-4 text-[30px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-[38px] lg:text-[44px]`}
          >
            Ready to Begin Your
            <span className="block text-[#E3B23C]">Spiritual Journey?</span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-white/75 sm:text-[16px] lg:mx-0">
            Speak to our expert team today — we&apos;ll guide you through every step, from booking
            to returning home, insha&apos;Allah.
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {trust.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3.5 py-1.5 text-[13px] font-medium text-white/85 backdrop-blur-sm"
              >
                <Icon className="h-4 w-4 text-[#EEC74C]" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: contact card ── */}
        <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] sm:p-6 lg:max-w-none">
          <h3 className="text-[18px] font-bold text-gray-900">Talk to our team</h3>
          <p className="mt-0.5 text-[13.5px] text-gray-500">
            Pick what you need help with and we&apos;ll start the chat for you.
          </p>

          {/* Topic chips */}
          <div role="radiogroup" aria-label="What do you need help with?" className="mt-4 flex flex-wrap gap-2">
            {topics.map((t) => {
              const active = t.id === topicId;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTopicId(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B43] focus-visible:ring-offset-2 ${
                    active
                      ? "border-[#006B43] bg-[#006B43] text-white"
                      : "border-gray-200 bg-gray-50 text-gray-700 hover:border-[#006B43]/40 hover:text-[#006B43]"
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5" />}
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Message preview — shows exactly what will be sent */}
          <div className="mt-4 rounded-2xl bg-[#ECE5DD] p-2.5">
            <p
              key={topic.id}
              aria-live="polite"
              className="cta-bubble ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3.5 py-2 text-[13.5px] leading-relaxed text-gray-800 shadow-sm"
            >
              {topic.message}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] text-[15px] font-bold text-white shadow-lg shadow-[#25D366]/30 transition-colors hover:bg-[#1EBE59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chat on WhatsApp
          </a>

          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex h-12 flex-col items-center justify-center rounded-xl border border-gray-200 text-gray-900 transition-colors hover:border-[#006B43] hover:bg-[#006B43]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B43] focus-visible:ring-offset-2"
            >
              <span className="flex items-center gap-1.5 text-[13.5px] font-bold leading-tight">
                <Phone className="h-4 w-4 text-[#006B43]" />
                Call us
              </span>
              <span className="text-[11px] leading-tight text-gray-500">{PHONE_DISPLAY}</span>
            </a>
            <Link
              href="/packages"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#EEC74C] text-[14px] font-bold text-gray-900 transition-colors hover:bg-[#F5D46E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9961F] focus-visible:ring-offset-2"
            >
              View packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ctaBubble {
          from { opacity: 0; transform: translateY(6px) scale(.98); }
          to   { opacity: 1; transform: none; }
        }
        .cta-bubble { animation: ctaBubble .3s cubic-bezier(.22,1,.36,1) both; transform-origin: top right; }
        @media (prefers-reduced-motion: reduce) { .cta-bubble { animation: none; } }
      `}</style>
    </section>
  );
}