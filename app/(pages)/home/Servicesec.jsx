"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  Star,
  Moon,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Info,
  X,
} from "lucide-react";

/* TODO: put your WhatsApp number here — country code first, no "+" or spaces (e.g. 447700900000) */
const WHATSAPP_NUMBER = "447000000000";

const whatsappLink = (pkg) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Assalamu alaikum, I'm interested in the ${pkg.title} (£${pkg.price} per person). Please share more details.`
  )}`;

/* ─── Package Data ───────────────────────────────────── */
const packages = [
  {
    id: 1,
    title: "7 Nights 3-Star Umrah Package",
    image: "/pics/hajj4.jpg",
    stars: 3,
    price: 599,
    badge: "Economy",
    badgeColor: "bg-[#006B43]",
    makkah: { nights: 4, hotel: "Al Kiswa Towers Hotel" },
    madinah: { nights: 3, hotel: "Grand Zowar Hotel" },
  },
  {
    id: 2,
    title: "10 Nights 3-Star Umrah Package",
    image: "/pics/hajj6.jpg",
    stars: 3,
    price: 665,
    badge: "Popular",
    badgeColor: "bg-[#EEC74C]",
    badgeTextColor: "text-gray-900",
    makkah: { nights: 6, hotel: "Al Kiswa Towers Hotel" },
    madinah: { nights: 4, hotel: "Grand Zowar Hotel" },
  },
  {
    id: 3,
    title: "7 Nights 4-Star Umrah Package",
    image: "/pics/slider1.jpg",
    stars: 4,
    price: 640,
    badge: "Best Value",
    badgeColor: "bg-[#006B43]",
    makkah: { nights: 4, hotel: "Emaar Andalusia Hotel" },
    madinah: { nights: 3, hotel: "ODST Madinah Hotel" },
  },
  {
    id: 4,
    title: "10 Nights 4-Star Umrah Package",
    image: "/pics/hajj4.jpg",
    stars: 4,
    price: 749,
    badge: "Comfort",
    badgeColor: "bg-[#006B43]",
    makkah: { nights: 6, hotel: "Emaar Andalusia Hotel" },
    madinah: { nights: 4, hotel: "ODST Madinah Hotel" },
  },
  {
    id: 5,
    title: "7 Nights 5-Star Umrah Package",
    image: "/pics/hajj6.jpg",
    stars: 5,
    price: 899,
    badge: "Premium",
    badgeColor: "bg-gradient-to-r from-[#EEC74C] to-[#f5a623]",
    badgeTextColor: "text-gray-900",
    makkah: { nights: 4, hotel: "Swissôtel Makkah" },
    madinah: { nights: 3, hotel: "Anwar Al Madinah Mövenpick" },
  },
  {
    id: 6,
    title: "14 Nights 5-Star Umrah Package",
    image: "/pics/slider1.jpg",
    stars: 5,
    price: 1199,
    badge: "Luxury",
    badgeColor: "bg-gradient-to-r from-[#EEC74C] to-[#f5a623]",
    badgeTextColor: "text-gray-900",
    makkah: { nights: 8, hotel: "Swissôtel Makkah" },
    madinah: { nights: 6, hotel: "Anwar Al Madinah Mövenpick" },
  },
];

function WhatsAppIcon({ className = "" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── Star renderer ───────────────────────────────────── */
function StarRating({ count }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < count ? "fill-[#EEC74C] text-[#EEC74C]" : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

/* ─── Single Package Card ────────────────────────────── */
function PackageCard({ pkg, onOpen }) {
  const totalNights = pkg.makkah.nights + pkg.madinah.nights;
  const badgeText = pkg.badgeTextColor ?? "text-white";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E9E4D6] bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* badge */}
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold tracking-wide shadow ${pkg.badgeColor} ${badgeText}`}>
          {pkg.badge}
        </span>

        {/* price */}
        <div className="absolute bottom-4 right-4 rounded-2xl bg-[#006B43] px-3 py-1.5 shadow-lg">
          <span className="text-lg font-extrabold text-white">£{pkg.price}</span>
          <span className="ml-0.5 text-[10px] font-medium text-green-200">/pp</span>
        </div>

        {/* stars */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-xl bg-black/40 px-2.5 py-1.5 backdrop-blur-sm">
          <StarRating count={pkg.stars} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-4 text-base font-bold leading-snug text-gray-900 sm:text-lg">
          <button
            type="button"
            onClick={() => onOpen(pkg)}
            aria-haspopup="dialog"
            className="group/title inline-flex items-start gap-1.5 rounded-md text-left transition-colors hover:text-[#006B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B43] focus-visible:ring-offset-2"
          >
            <span className="underline-offset-4 group-hover/title:underline">{pkg.title}</span>
            <Info className="mt-1 h-4 w-4 shrink-0 text-[#006B43]/50 transition-colors group-hover/title:text-[#006B43]" />
          </button>
        </h3>

        {/* nights pill */}
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-[#006B43]/6 px-3 py-2">
          <Moon className="h-4 w-4 shrink-0 text-[#006B43]" />
          <span className="text-xs font-semibold text-[#006B43]">{totalNights} Nights Total</span>
          <span className="ml-auto text-xs text-gray-400">
            {pkg.makkah.nights}N Makkah + {pkg.madinah.nights}N Madinah
          </span>
        </div>

        {/* hotels */}
        <div className="mb-5 space-y-2.5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#006B43]/10">
              <svg viewBox="0 0 20 20" className="h-4 w-4 fill-[#006B43]">
                <rect x="4" y="6" width="12" height="10" rx="1" />
                <rect x="8" y="12" width="4" height="4" rx="0.5" fill="white" />
                <rect x="7" y="4" width="6" height="3" rx="1" />
              </svg>
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#006B43]">
                Makkah — {pkg.makkah.nights} Nights
              </p>
              <p className="text-xs text-gray-500">{pkg.makkah.hotel}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EEC74C]/15">
              <BedDouble className="h-4 w-4 text-[#b8902a]" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#b8902a]">
                Madinah — {pkg.madinah.nights} Nights
              </p>
              <p className="text-xs text-gray-500">{pkg.madinah.hotel}</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <a
          href={whatsappLink(pkg)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1EBE5A] hover:shadow-md"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Contact Now on WhatsApp
        </a>
      </div>
    </div>
  );
}

/* ─── Package Details Popup ──────────────────────────── */
function PackageModal({ pkg, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!pkg) return;
    const lastFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // stop the page scrolling behind the popup
    closeRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      lastFocused?.focus?.(); // return focus to the heading that opened it
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  const totalNights = pkg.makkah.nights + pkg.madinah.nights;
  const badgeText = pkg.badgeTextColor ?? "text-white";

  return createPortal(
    <div
      className="pkg-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pkg-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="pkg-panel relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-3xl"
      >
        {/* Image */}
        <div className="relative h-48 sm:h-56">
          <Image src={pkg.image} alt={pkg.title} fill sizes="(max-width:640px) 100vw, 512px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
          <span className={`absolute left-5 top-5 rounded-full px-3 py-1 text-xs font-bold tracking-wide shadow ${pkg.badgeColor} ${badgeText}`}>
            {pkg.badge}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-5 flex items-center gap-2 rounded-xl bg-black/40 px-2.5 py-1.5 backdrop-blur-sm">
            <StarRating count={pkg.stars} />
            <span className="text-xs font-semibold text-white">{pkg.stars}-Star Hotels</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <h3 id="pkg-modal-title" className="text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
            {pkg.title}
          </h3>

          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-sm text-gray-500">From</span>
            <span className="text-3xl font-extrabold text-[#006B43]">£{pkg.price}</span>
            <span className="text-sm text-gray-500">per person</span>
          </div>

          {/* Nights */}
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#006B43]/[0.06] px-4 py-3">
            <Moon className="h-4 w-4 shrink-0 text-[#006B43]" />
            <span className="text-sm font-semibold text-[#006B43]">{totalNights} Nights Total</span>
            <span className="ml-auto text-sm text-gray-500">
              {pkg.makkah.nights}N Makkah + {pkg.madinah.nights}N Madinah
            </span>
          </div>

          {/* Hotels */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E9E4D6] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#006B43]">
                Makkah · {pkg.makkah.nights} Nights
              </p>
              <p className="mt-1 font-semibold text-gray-900">{pkg.makkah.hotel}</p>
            </div>
            <div className="rounded-2xl border border-[#E9E4D6] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#b8902a]">
                Madinah · {pkg.madinah.nights} Nights
              </p>
              <p className="mt-1 font-semibold text-gray-900">{pkg.madinah.hotel}</p>
            </div>
          </div>

          {/* Optional: add an `includes: [...]` array to a package to list what's included */}
          {pkg.includes?.length > 0 && (
            <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-gray-700">
              {pkg.includes.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#006B43]" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          {/* Action */}
          <a
            href={whatsappLink(pkg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1EBE5A]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Contact Now on WhatsApp
          </a>
        </div>
      </div>

      <style>{`
        @keyframes pkgFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes pkgUp { from { opacity: 0; transform: translateY(24px) scale(.98) } to { opacity: 1; transform: none } }
        .pkg-backdrop { animation: pkgFade .2s ease-out both }
        .pkg-panel { animation: pkgUp .3s cubic-bezier(.22,1,.36,1) both }
        @media (prefers-reduced-motion: reduce) { .pkg-backdrop, .pkg-panel { animation: none } }
      `}</style>
    </div>,
    document.body
  );
}

/* ═══ MAIN SECTION ════════════════════════════════════ */
export default function PackagesSection() {
  // On desktop show 3 at a time, on mobile 1 at a time
  // We track by "page" index (0-based)
  const DESKTOP_VISIBLE = 3;

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const openPackage = useCallback((pkg) => setSelected(pkg), []);
  const closePackage = useCallback(() => setSelected(null), []);

  // Matches Tailwind's `sm` breakpoint, where the layout switches from 1 card to the grid
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => {
      setIsMobile(mq.matches);
      // Going from 1 card to 3: don't leave the grid showing fewer than 3 cards
      if (!mq.matches) setCurrent((c) => Math.min(c, packages.length - DESKTOP_VISIBLE));
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () =>
    setCurrent((c) => Math.min(isMobile ? packages.length - 1 : packages.length - DESKTOP_VISIBLE, c + 1));

  const canPrev = current > 0;
  const canNextDesktop = current < packages.length - DESKTOP_VISIBLE;
  const canNextMobile = current < packages.length - 1;

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">

      {/* subtle bg pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L33 27 L60 30 L33 33 L30 60 L27 33 L0 30 L27 27 Z' fill='%23006B43'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* ── Header row: title left, arrows right ── */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#EEC74C]/40 bg-[#EEC74C]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#006B43]">
              <Sparkles className="h-3.5 w-3.5 text-[#EEC74C]" />
              Ideal Hajj &amp; Umrah Services
            </span>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Our{" "}
              <span className="bg-gradient-to-r from-[#006B43] to-[#00a86b] bg-clip-text italic font-serif text-transparent">
                Umrah Packages
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-gray-500">
              Economy to luxury — every package designed around your comfort and devotion.
            </p>
          </div>

          {/* Arrow controls — top right */}
          <div className="flex items-center gap-3">
            {/* counter */}
            <span className="text-sm font-medium text-gray-400">
              <span className="font-bold text-[#006B43]">{String(current + 1).padStart(2, "0")}</span>
              {" / "}
              {String(packages.length).padStart(2, "0")}
            </span>
            <button
              onClick={prev}
              disabled={!canPrev}
              aria-label="Previous packages"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E4D6] bg-white shadow-sm transition-all hover:border-[#006B43] hover:bg-[#006B43] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 [&:not(:disabled)]:text-[#006B43]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              disabled={isMobile ? !canNextMobile : !canNextDesktop}
              aria-label="Next packages"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#006B43] bg-[#006B43] text-white shadow-sm transition-all hover:bg-[#005535] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* ── Desktop: 3 cards ── */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.slice(current, current + DESKTOP_VISIBLE).map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onOpen={openPackage} />
          ))}
        </div>

        {/* ── Mobile: 1 card ── */}
        <div className="sm:hidden">
          <PackageCard pkg={packages[current]} onOpen={openPackage} />
          {/* dot indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {packages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to package ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === current
                    ? "w-6 bg-[#006B43]"
                    : "w-2 bg-[#006B43]/25"
                }`}
              />
            ))}
          </div>
        </div>

      </div>

      <PackageModal pkg={selected} onClose={closePackage} />
    </section>
  );
}