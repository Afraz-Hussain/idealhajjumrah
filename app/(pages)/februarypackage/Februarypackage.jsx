"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Star,
  Hotel,
  Plane,
  Bus,
  FileCheck2,
  Moon,
  Minus,
  Plus,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

/* ─────────────────────────────────────────────
   ⚠️ Package data — hotels, stays aur prices check / update kar lein
───────────────────────────────────────────── */
export const TIERS = {
  3: { label: "3 Star February", subtitle: "Affordable February Umrah for families and groups" },
  4: { label: "4 Star February", subtitle: "Comfortable hotels — ideal for the half-term break" },
  5: { label: "5 Star February", subtitle: "Luxury stays close to the holy mosques" },
};

export const packages = [
  {
    id: "f3-10a",
    stars: 3,
    duration: "10 nights",
    title: "3 Star 10 Nights February Umrah",
    image: "/pics/hajj4.jpg",
    description:
      "A longer stay in Makkah — seven nights near the Haram and three in Madinah, in the cool February weather.",
    makkah: { hotel: "Nawazi Watheer Hotel", stay: "7 nights" },
    madinah: { hotel: "Al Eiman Al Nour Hotel", stay: "3 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 690,
  },
  {
    id: "f3-10b",
    stars: 3,
    duration: "10 nights",
    title: "3 Star Economy 10 Days Package",
    image: "/pics/hajj6.jpg",
    description:
      "Six nights in Makkah and four in Madinah — a balanced, budget-friendly February Umrah.",
    makkah: { hotel: "Amjad Al Deafah Makkah", stay: "6 nights" },
    madinah: { hotel: "Al Eiman Al Ohud", stay: "4 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 720,
  },
  {
    id: "f3-14n",
    stars: 3,
    duration: "14 nights",
    title: "3 Star Economy 2 Weeks",
    image: "/pics/slider1.jpg",
    description:
      "Two weeks in the holy cities at an economy price — eight nights in Makkah and six in Madinah.",
    makkah: { hotel: "Al Kiswah Towers Hotel", stay: "8 nights" },
    madinah: { hotel: "Al Mukhtara Golden Hotel", stay: "6 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 770,
  },
  {
    id: "f4-8n",
    stars: 4,
    duration: "8 nights",
    title: "4 Star 8 Nights February Umrah",
    image: "/pics/hajj6.jpg",
    description:
      "Four nights in Makkah and four in Madinah — a great fit for the February half-term.",
    makkah: { hotel: "Dar Al Eiman Ajyad Hotel", stay: "4 nights" },
    madinah: { hotel: "Al Ansar New Palace Hotel", stay: "4 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 760,
  },
  {
    id: "f4-10n",
    stars: 4,
    duration: "10 nights",
    title: "4 Star Economy 10 Nights Package",
    image: "/pics/slider1.jpg",
    description:
      "Seven nights at Nawazi Watheer in Makkah and three at Saja Al Madinah.",
    makkah: { hotel: "Nawazi Watheer", stay: "7 nights" },
    madinah: { hotel: "Saja Al Madinah", stay: "3 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 730,
  },
  {
    id: "f4-14n",
    stars: 4,
    duration: "14 nights",
    title: "4 Star Economy 2 Weeks",
    image: "/pics/hajj4.jpg",
    description:
      "Two weeks in four-star hotels — seven nights at Elaf Ajyad and seven at Al Eiman Taibah.",
    makkah: { hotel: "Elaf Ajyad", stay: "7 nights" },
    madinah: { hotel: "Al Eiman Taibah", stay: "7 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 840,
  },
  {
    id: "f5-8n",
    stars: 5,
    duration: "8 nights",
    title: "5 Star Economy 8 Days Package",
    image: "/pics/hajj4.jpg",
    description:
      "Five-star comfort for the half-term week — four nights in Makkah and four in Madinah.",
    makkah: { hotel: "Dar Al Eiman Royal Hotel", stay: "4 nights" },
    madinah: { hotel: "Millennium Taiba Hotel", stay: "4 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 900,
  },
  {
    id: "f5-10n",
    stars: 5,
    duration: "10 nights",
    title: "5 Star 10 Nights February Umrah",
    image: "/pics/hajj6.jpg",
    description:
      "Five nights at Mövenpick Hajar Tower beside the Haram and five at Pullman ZamZam Madinah.",
    makkah: { hotel: "Mövenpick Hajar Tower", stay: "5 nights" },
    madinah: { hotel: "Pullman ZamZam Madinah", stay: "5 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 980,
  },
  {
    id: "f5-14n",
    stars: 5,
    duration: "14 nights",
    title: "5 Star 14 Nights February Umrah",
    image: "/pics/slider1.jpg",
    description:
      "Two weeks of five-star comfort — seven nights at Anjum Hotel and seven at Crowne Plaza Madinah.",
    makkah: { hotel: "Anjum Hotel", stay: "7 nights" },
    madinah: { hotel: "Crowne Plaza Madinah", stay: "7 nights" },
    includes: ["Flights", "Visa", "Hotel", "Transport"],
    price: 1200,
  },
];

// Breakfast / meals are not included in the packages above
const MEALS_NOTE = "Breakfast and meals are not included — ask us about adding a meal plan.";

// "When in February?" options offered in the popup
const WHEN = ["Early February", "February half-term", "Late February", "Flexible dates"];

const includeIcons = { Visa: FileCheck2, Flights: Plane, Hotel: Hotel, Transport: Bus };

const gbp = (n) => `£${n.toLocaleString("en-GB")}`;

function WhatsAppIcon({ className = "" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function Stars({ count, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${count} star`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-[#EEC74C] text-[#EEC74C]" />
      ))}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Card
───────────────────────────────────────────── */
function PackageCard({ pkg, onOpen, whatsappNumber }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EDE6D3] bg-white shadow-[0_18px_40px_-28px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgba(0,0,0,0.45)]">
      <button
        type="button"
        onClick={() => onOpen(pkg)}
        aria-label={`View details: ${pkg.title}`}
        className="relative block h-48 overflow-hidden"
      >
        <Image
          src={pkg.image}
          alt=""
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
        <span className="absolute left-4 tfp-4 inline-flex items-center gap-1.5 rounded-full bg-[#012918]/85 px-3 py-1.5 backdrfp-blur-sm">
          <Stars count={pkg.stars} />
        </span>
        <span className="absolute right-4 tfp-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[12px] font-bold text-[#012918]">
          <Moon className="h-3.5 w-3.5 text-[#A87F12]" />
          {pkg.duration}
        </span>
        <span className="absolute bottom-4 left-4 text-left">
          <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-white/75">Per person</span>
          <span className="block text-[26px] font-extrabold leading-none text-white">{gbp(pkg.price)}</span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className={`${playfair.className} text-[19px] font-bold leading-snug text-gray-900`}>
          <button type="button" onClick={() => onOpen(pkg)} className="text-left transition-colors hover:text-[#006B43]">
            {pkg.title}
          </button>
        </h3>

        <ul className="mt-4 space-y-2.5 border-t border-[#F0EBDD] pt-4 text-[14px]">
          {[
            ["Makkah", pkg.makkah],
            ["Madinah", pkg.madinah],
          ].map(([city, s]) => (
            <li key={city} className="flex items-start gap-3">
              <Hotel className="mt-0.5 h-4 w-4 shrink-0 text-[#006B43]" />
              <span className="text-gray-700">
                <span className="font-semibold text-gray-900">{city}:</span> {s.hotel}
                <span className="text-gray-500"> · {s.stay}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {pkg.includes.map((inc) => (
            <span key={inc} className="rounded-full bg-[#006B43]/[0.07] px-2.5 py-1 text-[12px] font-medium text-[#006B43]">
              {inc}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => onOpen(pkg)}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#006B43] text-[14px] font-semibold text-white transition-colors hover:bg-[#00573A]"
          >
            View details
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Assalamu Alaikum! I'm interested in the ${pkg.title} (${gbp(pkg.price)} per person). Please share more details.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${pkg.title} on WhatsApp`}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#1DA851] transition-colors hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────
   Popup
───────────────────────────────────────────── */
function PackageModal({ pkg, onClose, whatsappNumber }) {
  const [travellers, setTravellers] = useState(2);
  const [when, setWhen] = useState("");
  const closeRef = useRef(null);

  useEffect(() => {
    if (!pkg) return;
    setTravellers(2);
    setWhen("");
    const lastFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      lastFocused?.focus?.();
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  const total = pkg.price * travellers;
  const message =
    `Assalamu Alaikum! I'm interested in the ${pkg.title} (${gbp(pkg.price)} per person).\n` +
    `Travellers: ${travellers}\n` +
    (when ? `Preferred dates: ${when}\n` : "") +
    "Please share availability and details.";

  return createPortal(
    <div
      className="fp-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrfp-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="fp-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="fp-panel relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-2xl sm:rounded-3xl"
      >
        <div className="relative h-44 sm:h-52">
          <Image src={pkg.image} alt="" fill sizes="(max-width:640px) 100vw, 672px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012918]/90 via-[#012918]/30 to-black/10" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 tfp-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEC74C] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#012918]">
              {TIERS[pkg.stars].label} · {pkg.duration}
            </span>
            <h2 id="fp-modal-title" className={`${playfair.className} mt-3 text-[24px] font-bold leading-tight text-white sm:text-[28px]`}>
              {pkg.title}
            </h2>
          </div>
        </div>

        <div className="p-6">
          <p className="text-[15px] leading-relaxed text-gray-600">{pkg.description}</p>

          {/* Hotels */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["Makkah", pkg.makkah, "text-[#006B43]"],
              ["Madinah", pkg.madinah, "text-[#A87F12]"],
            ].map(([city, s, color]) => (
              <div key={city} className="rounded-2xl border border-[#EDE6D3] p-4">
                <p className={`text-[11.5px] font-bold uppercase tracking-[0.12em] ${color}`}>
                  {city} · {s.stay}
                </p>
                <p className="mt-1 font-semibold text-gray-900">{s.hotel}</p>
                <Stars count={pkg.stars} className="mt-1.5" />
              </div>
            ))}
          </div>

          {/* Included */}
          <h3 className="mt-6 text-[12px] font-bold uppercase tracking-[0.12em] text-gray-800">What&apos;s included</h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {pkg.includes.map((inc) => {
              const Icon = includeIcons[inc] ?? FileCheck2;
              return (
                <div key={inc} className="flex items-center gap-2 rounded-xl bg-[#FAF8F3] px-3 py-2.5 text-[14px] font-medium text-gray-800">
                  <Icon className="h-4 w-4 text-[#006B43]" />
                  {inc}
                </div>
              );
            })}
          </div>

          <p className="mt-2.5 text-[13px] text-gray-500">{MEALS_NOTE}</p>

          {/* Plan */}
          <h3 className="mt-6 text-[12px] font-bold uppercase tracking-[0.12em] text-gray-800">Plan your trip</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-2.5">
              <span className="text-[14px] font-medium text-gray-700">Travellers</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Fewer travellers"
                  disabled={travellers <= 1}
                  onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#006B43]/25 text-[#006B43] transition-colors hover:bg-[#006B43] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span aria-live="polite" className="w-6 text-center font-bold tabular-nums text-gray-900">
                  {travellers}
                </span>
                <button
                  type="button"
                  aria-label="More travellers"
                  disabled={travellers >= 20}
                  onClick={() => setTravellers((t) => Math.min(20, t + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#006B43]/25 text-[#006B43] transition-colors hover:bg-[#006B43] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <label className="relative block">
              <span className="sr-only">When in February</span>
              <select
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                className={`h-full min-h-[52px] w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-[14px] outline-none focus:border-[#006B43] focus:ring-4 focus:ring-[#006B43]/10 ${
                  when ? "text-gray-900" : "text-gray-500"
                }`}
              >
                <option value="">When in February? (optional)</option>
                {WHEN.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 tfp-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            </label>
          </div>

          {/* Price */}
          <div className="mt-5 flex items-end justify-between gap-4 rounded-2xl bg-[#012918] px-5 py-4 text-white">
            <div>
              <p className="text-[12px] uppercase tracking-[0.12em] text-white/60">Per person</p>
              <p className="text-[28px] font-extrabold leading-tight text-[#EEC74C]">{gbp(pkg.price)}</p>
            </div>
            <div className="text-right">
              <p className="text-[12px] text-white/60">
                Estimated total · {travellers} {travellers === 1 ? "traveller" : "travellers"}
              </p>
              <p className="text-[20px] font-bold">{gbp(total)}</p>
            </div>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] text-[15px] font-bold text-white shadow-lg shadow-[#25D366]/25 transition-colors hover:bg-[#1EBE59]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Book on WhatsApp
          </a>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12.5px] text-gray-500">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#006B43]" />
            No payment needed to enquire · prices may change with availability
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fpFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes fpUp { from { opacity: 0; transform: translateY(24px) scale(.98) } to { opacity: 1; transform: none } }
        .fp-backdrop { animation: fpFade .2s ease-out both }
        .fp-panel { animation: fpUp .3s cubic-bezier(.22,1,.36,1) both }
        @media (prefers-reduced-motion: reduce) { .fp-backdrop, .fp-panel { animation: none } }
      `}</style>
    </div>,
    document.body
  );
}

/* ─────────────────────────────────────────────
   Section
───────────────────────────────────────────── */
const FILTERS = [
  { key: "all", label: "All packages" },
  { key: 3, label: "3 Star" },
  { key: 4, label: "4 Star" },
  { key: 5, label: "5 Star" },
];

export default function FebruaryPackages({ whatsappNumber }) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  const list = filter === "all" ? packages : packages.filter((p) => p.stars === filter);
  const info = filter === "all" ? null : TIERS[filter];

  const open = useCallback((pkg) => setSelected(pkg), []);
  const close = useCallback(() => setSelected(null), []);

  // Mobile slider
  const step = () => {
    const t = trackRef.current;
    return t && t.children.length > 1 ? t.children[1].offsetLeft - t.children[0].offsetLeft : t?.clientWidth || 1;
  };
  const goTo = (i) => {
    const index = Math.max(0, Math.min(list.length - 1, i));
    trackRef.current?.scrollTo({ left: index * step(), behavior: "smooth" });
  };
  const onScroll = () => {
    const t = trackRef.current;
    if (t) setActive(Math.min(list.length - 1, Math.round(t.scrollLeft / step())));
  };

  // Back to the first card when the filter changes
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    setActive(0);
  }, [filter]);

  return (
    <section id="packages" className="scroll-mt-24 pb-16 pt-12 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">February Umrah</p>
          <h2 className={`${playfair.className} mt-2 text-[32px] font-bold leading-tight text-gray-900 sm:text-[42px]`}>
            Choose Your February Package
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[15.5px] text-gray-600">
            {info ? info.subtitle : "3, 4 and 5-star February packages with flights, visa, hotels and transport."}
          </p>
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Package type"
          className="mx-auto mt-7 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-[#EDE6D3] bg-white p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FILTERS.map((f) => {
            const isActive = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(f.key)}
                className={`shrink-0 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors sm:px-5 ${
                  isActive ? "bg-[#006B43] text-white shadow" : "text-gray-600 hover:text-[#006B43]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Mobile arrows */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous package"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE6D3] bg-white text-[#006B43] shadow-sm disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[3.5rem] text-center text-[14px] font-semibold tabular-nums text-gray-500">
            {active + 1} / {list.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === list.length - 1}
            aria-label="Next package"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#006B43] text-white shadow-sm disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Cards — swipe slider on mobile, grid on larger screens */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="-mx-5 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {list.map((pkg) => (
            <div key={pkg.id} className="w-full shrink-0 snap-center sm:w-auto">
              <PackageCard pkg={pkg} onOpen={open} whatsappNumber={whatsappNumber} />
            </div>
          ))}
        </div>

        {/* Mobile dots */}
        <div className="mt-4 flex justify-center gap-2 sm:hidden">
          {list.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to package ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-[#006B43]" : "w-2 bg-[#006B43]/25"}`}
            />
          ))}
        </div>
      </div>

      <PackageModal pkg={selected} onClose={close} whatsappNumber={whatsappNumber} />
    </section>
  );
}