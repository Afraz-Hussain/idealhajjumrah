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
  3: { label: "3 Star Economy", subtitle: "Comfort and convenience at affordable prices" },
  4: { label: "4 Star Standard", subtitle: "Premium services with enhanced comfort" },
  5: { label: "5 Star Luxury", subtitle: "Luxury and excellence for the ultimate experience" },
};

export const packages = [
  {
    id: "3s-7n",
    stars: 3,
    duration: "7 nights",
    title: "7 Nights 3 Star Economy Umrah Package",
    image: "/pics/hajj4.jpg",
    description:
      "A short, affordable Umrah with four nights in Makkah and three nights in Madinah — ideal for a first Umrah or a quick spiritual break.",
    makkah: { hotel: "Al Kiswah Towers", stay: "04 nights" },
    madinah: { hotel: "Al Eiman Al Nour", stay: "03 nights" },
    includes: ["Visa", "Flights", "Hotel"],
    price: 655,
  },
  {
    id: "3s-10d",
    stars: 3,
    duration: "10 days",
    title: "10 Days 3 Star Economy Umrah Package",
    image: "/pics/hajj6.jpg",
    description:
      "Ten days split between Makkah and Madinah, giving you more time for worship without stretching your budget.",
    makkah: { hotel: "Nawazi Watheer", stay: "06 days" },
    madinah: { hotel: "Al Eiman Al Nour", stay: "04 days" },
    includes: ["Visa", "Flights", "Hotel"],
    price: 690,
  },
  {
    id: "3s-2w",
    stars: 3,
    duration: "14 nights",
    title: "2 Weeks 3 Star Economy Umrah Package",
    image: "/pics/slider1.jpg",
    description:
      "Two full weeks in the holy cities at an economy price — eight nights in Makkah and six nights in Madinah.",
    makkah: { hotel: "Al Kiswah Towers", stay: "08 nights" },
    madinah: { hotel: "Al Mukhtara Golden", stay: "06 nights" },
    includes: ["Visa", "Flights", "Hotel"],
    price: 819,
  },
  {
    id: "4s-7d",
    stars: 4,
    duration: "7 days",
    title: "7 Days 4 Star Economy Umrah Package",
    image: "/pics/hajj6.jpg",
    description:
      "Four-star comfort on a seven-day schedule, with transport between Makkah and Madinah included.",
    makkah: { hotel: "Dar Al Eiman Ajyad", stay: "04 days" },
    madinah: { hotel: "Al Eiman Al Qibla", stay: "03 days" },
    includes: ["Visa", "Flights", "Hotel", "Transport"],
    price: 720,
  },
  {
    id: "4s-10d",
    stars: 4,
    duration: "10 days",
    title: "4 Star Economy 10 Days Umrah Package",
    image: "/pics/slider1.jpg",
    description:
      "A balanced ten-day Umrah in four-star hotels — six days in Makkah and four in Madinah, with transport included.",
    makkah: { hotel: "Amjad Al Deafah", stay: "06 days" },
    madinah: { hotel: "Al Eiman Al Ohud", stay: "04 days" },
    includes: ["Visa", "Flights", "Hotel", "Transport"],
    price: 815,
  },
  {
    id: "4s-14d",
    stars: 4,
    duration: "14 days",
    title: "4 Star Economy 14 Days Umrah Package",
    image: "/pics/hajj4.jpg",
    description:
      "Two relaxed weeks in four-star hotels, with eight days in Makkah, six in Madinah and transport throughout.",
    makkah: { hotel: "Dar Al Eiman", stay: "08 days" },
    madinah: { hotel: "Dar Al Naeem", stay: "06 days" },
    includes: ["Visa", "Flights", "Hotel", "Transport"],
    price: 970,
  },
  {
    id: "5s-10d",
    stars: 5,
    duration: "10 nights",
    title: "5 Star Super 10 Days Umrah Package",
    image: "/pics/hajj4.jpg",
    description:
      "Five-star stays with an equal five nights in Makkah and Madinah — comfort and closeness to the holy mosques.",
    makkah: { hotel: "Makarem Ajyad", stay: "05 nights" },
    madinah: { hotel: "Al Eiman Royal", stay: "05 nights" },
    includes: ["Visa", "Flights", "Hotel", "Transport"],
    price: 815,
  },
  {
    id: "5s-zamzam",
    stars: 5,
    duration: "7 nights",
    title: "5 Star Deluxe Zam Zam Special Umrah Package",
    image: "/pics/hajj6.jpg",
    description:
      "Stay at Pullman Zam Zam in both Makkah and Madinah for a seamless five-star experience.",
    makkah: { hotel: "Pullman Zam Zam", stay: "04 nights" },
    madinah: { hotel: "Pullman Zam Zam", stay: "03 nights" },
    includes: ["Visa", "Flights", "Hotel", "Transport"],
    price: 845,
  },
  {
    id: "5s-14n",
    stars: 5,
    duration: "14 nights",
    title: "5 Star Economy 14 Nights Special Umrah Package",
    image: "/pics/slider1.jpg",
    description:
      "Fourteen nights of five-star comfort — eight in Makkah at Al Shohada and six in Madinah at Al Medina Harmony.",
    makkah: { hotel: "Al Shohada", stay: "08 nights" },
    madinah: { hotel: "Al Medina Harmony", stay: "06 nights" },
    includes: ["Visa", "Flights", "Hotel", "Transport"],
    price: 915,
  },
];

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
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#012918]/85 px-3 py-1.5 backdrop-blur-sm">
          <Stars count={pkg.stars} />
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[12px] font-bold text-[#012918]">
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
function nextMonths(count = 12) {
  const now = new Date();
  return Array.from({ length: count }, (_, i) =>
    new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" })
  );
}

function PackageModal({ pkg, onClose, whatsappNumber }) {
  const [travellers, setTravellers] = useState(2);
  const [month, setMonth] = useState("");
  // Built in the browser only — `new Date()` can't run while Next.js prerenders the page
  const [months, setMonths] = useState([]);
  useEffect(() => setMonths(nextMonths()), []);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!pkg) return;
    setTravellers(2);
    setMonth("");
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
    (month ? `Preferred month: ${month}\n` : "") +
    "Please share availability and details.";

  return createPortal(
    <div
      className="up-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="up-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="up-panel relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-2xl sm:rounded-3xl"
      >
        <div className="relative h-44 sm:h-52">
          <Image src={pkg.image} alt="" fill sizes="(max-width:640px) 100vw, 672px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012918]/90 via-[#012918]/30 to-black/10" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEC74C] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#012918]">
              {TIERS[pkg.stars].label} · {pkg.duration}
            </span>
            <h2 id="up-modal-title" className={`${playfair.className} mt-3 text-[24px] font-bold leading-tight text-white sm:text-[28px]`}>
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
              <span className="sr-only">Preferred travel month</span>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className={`h-full min-h-[52px] w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-[14px] outline-none focus:border-[#006B43] focus:ring-4 focus:ring-[#006B43]/10 ${
                  month ? "text-gray-900" : "text-gray-500"
                }`}
              >
                <option value="">Preferred month (optional)</option>
                {months.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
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
            No payment needed to enquire · prices may vary by travel date
          </p>
        </div>
      </div>

      <style>{`
        @keyframes upFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes upUp { from { opacity: 0; transform: translateY(24px) scale(.98) } to { opacity: 1; transform: none } }
        .up-backdrop { animation: upFade .2s ease-out both }
        .up-panel { animation: upUp .3s cubic-bezier(.22,1,.36,1) both }
        @media (prefers-reduced-motion: reduce) { .up-backdrop, .up-panel { animation: none } }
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

export default function UmrahPackages({ season = "2026", whatsappNumber }) {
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
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Umrah {season}</p>
          <h2 className={`${playfair.className} mt-2 text-[32px] font-bold leading-tight text-gray-900 sm:text-[42px]`}>
            Choose Your Umrah Package
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[15.5px] text-gray-600">
            {info ? info.subtitle : "3, 4 and 5-star packages with flights, visa and hotels in Makkah and Madinah."}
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