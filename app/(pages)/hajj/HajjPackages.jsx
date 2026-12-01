"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Bus,
  Hotel,
  Tent,
  MapPin,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

/* ─────────────────────────────────────────────
   ⚠️ Package data — hotels, nights aur prices check / update kar lein
───────────────────────────────────────────── */
const packages = [
  {
    id: "budget",
    tier: "Budget",
    title: "Budget Hajj Package",
    subtitle: "with Quality Services",
    image: "/pics/hajj4.jpg",
    description:
      "A value-focused package with a longer stay in Makkah, Azizia accommodation for the days of Hajj and a peaceful three-night stay in Madinah.",
    stays: [
      { type: "hotel", place: "Makkah", hotel: "Anjum Hotel", detail: "08 nights stay" },
      { type: "azizia", place: "Azizia", hotel: "Manarat al Mashaer", detail: "5/6 days · 03 nights & 02 nights stay" },
      { type: "hajj", place: "Hajj 5 days", hotel: "Mina, Arafat & Muzdalifah", detail: "05 days stay" },
      { type: "hotel", place: "Madinah", hotel: "Emaar Royal Hotel", detail: "03 nights stay" },
    ],
    transport: "Private buses",
    prices: { quad: 8050, triple: 8385, double: 8890 },
  },
  {
    id: "elite",
    tier: "Elite",
    title: "Elite Hajj Package",
    subtitle: "with Private Transport",
    image: "/pics/hajj6.jpg",
    description:
      "Stay at the Fairmont Clock Tower right beside the Haram, followed by Azizia, the five days of Hajj and three nights in Madinah.",
    stays: [
      { type: "hotel", place: "Makkah", hotel: "Fairmont Clock Tower", detail: "03 nights stay" },
      { type: "azizia", place: "Azizia", hotel: "Manarat al Mashaer", detail: "5/6 days · 03 nights & 02 nights stay" },
      { type: "hajj", place: "Hajj 5 days", hotel: "Mina, Arafat & Muzdalifah", detail: "05 days stay" },
      { type: "hotel", place: "Madinah", hotel: "Emaar Royal Hotel", detail: "03 nights stay" },
    ],
    transport: "Private buses",
    prices: { quad: 8310, triple: 8670, double: 9125 },
  },
  {
    id: "executive",
    tier: "Executive",
    title: "Executive Hajj Package",
    subtitle: "with Private Transport",
    image: "/pics/slider1.jpg",
    description:
      "Begin your journey in Madinah at Emaar Royal Hotel, then move to Azizia for the days of Hajj — with private transport throughout.",
    stays: [
      { type: "hotel", place: "Madinah", hotel: "Emaar Royal Hotel", detail: "03 nights stay" },
      { type: "azizia", place: "Azizia", hotel: "Manarat al Mashaer", detail: "5/6 days · 03 nights & 02 nights stay" },
      { type: "hajj", place: "Hajj 5 days", hotel: "Mina, Arafat & Muzdalifah", detail: "05 days stay" },
    ],
    transport: "Private buses",
    prices: { quad: 7680, triple: 7985, double: 8250 },
  },
  {
    id: "gold",
    tier: "Gold",
    title: "Gold Hajj Package",
    subtitle: "with 5-Star Accommodation",
    image: "/pics/hajj4.jpg",
    description:
      "Azizia accommodation at Manarat al Mashaer for the days of Hajj, followed by a three-night stay at Emaar Royal Hotel in Madinah.",
    stays: [
      { type: "azizia", place: "Azizia", hotel: "Manarat al Mashaer", detail: "5/6 days · 03 nights & 02 nights stay" },
      { type: "hajj", place: "Hajj 5 days", hotel: "Mina, Arafat & Muzdalifah", detail: "05 days stay" },
      { type: "hotel", place: "Madinah", hotel: "Emaar Royal Hotel", detail: "03 nights stay" },
    ],
    transport: "Private buses",
    prices: { quad: 7680, triple: 7985, double: 8250 },
  },
  {
    id: "platinum",
    tier: "Platinum",
    title: "Platinum Hajj Package",
    subtitle: "with 5-Star Hotels",
    image: "/pics/hajj6.jpg",
    description:
      "Start in Madinah, then four nights at Mövenpick Hajar Tower beside the Haram before a shorter Azizia stay and the days of Hajj.",
    stays: [
      { type: "hotel", place: "Madinah", hotel: "Emaar Royal Hotel", detail: "03 nights stay" },
      { type: "hotel", place: "Makkah", hotel: "Mövenpick Hajar Tower", detail: "04 nights stay" },
      { type: "azizia", place: "Azizia", hotel: "Manarat al Mashaer", detail: "2/3 days · 02 nights stay" },
      { type: "hajj", place: "Hajj 5 days", hotel: "Mina, Arafat & Muzdalifah", detail: "05 days stay" },
    ],
    transport: "Private buses",
    prices: { quad: 9840, triple: 10450, double: 11125 },
  },
  {
    id: "family",
    tier: "Families & Groups",
    title: "Customised Platinum Package",
    subtitle: "for Families & Groups",
    image: "/pics/slider1.jpg",
    description:
      "The Platinum itinerary, shaped around your family or group. Tell us your group size and dates and we'll arrange rooms and schedule to suit you.",
    stays: [
      { type: "hotel", place: "Makkah", hotel: "Mövenpick Hajar Tower", detail: "04 nights stay" },
      { type: "azizia", place: "Azizia", hotel: "Manarat al Mashaer", detail: "2/3 days · 02 nights stay" },
      { type: "hajj", place: "Hajj 5 days", hotel: "Mina, Arafat & Muzdalifah", detail: "05 days stay" },
      { type: "hotel", place: "Madinah", hotel: "Emaar Royal Hotel", detail: "03 nights stay" },
    ],
    transport: "Private buses",
    prices: { quad: 9840, triple: 10450, double: 11125 },
  },
];

const ROOMS = [
  { key: "quad", label: "Quad", note: "4 sharing" },
  { key: "triple", label: "Triple", note: "3 sharing" },
  { key: "double", label: "Double", note: "2 sharing" },
];

const stayIcon = { hotel: Hotel, azizia: MapPin, hajj: Tent };

const usd = (n) => `USD ${n.toLocaleString("en-US")}`;
const fromPrice = (pkg) => Math.min(...Object.values(pkg.prices));

const whatsappLink = (number, pkg, room, season) =>
  `https://wa.me/${number}?text=${encodeURIComponent(
    `Assalamu Alaikum! I'm interested in the ${pkg.title} ${pkg.subtitle} (Hajj ${season})` +
      (room ? ` — ${room.label} room, ${usd(pkg.prices[room.key])} per person` : "") +
      ". Please share more details."
  )}`;

function WhatsAppIcon({ className = "" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Card
───────────────────────────────────────────── */
function PackageCard({ pkg, onOpen, whatsappNumber, season }) {
  const hotels = pkg.stays.filter((s) => s.type === "hotel");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EDE6D3] bg-white shadow-[0_18px_40px_-28px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgba(0,0,0,0.45)]">
      <button
        type="button"
        onClick={() => onOpen(pkg)}
        aria-label={`View details: ${pkg.title}`}
        className="relative block h-52 overflow-hidden"
      >
        <Image
          src={pkg.image}
          alt=""
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-[#012918]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#EEC74C] backdrop-blur-sm">
          {pkg.tier}
        </span>
        <span className="absolute bottom-4 left-4 text-left">
          <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-white/75">From</span>
          <span className="block text-[24px] font-extrabold leading-tight text-white">{usd(fromPrice(pkg))}</span>
          <span className="block text-[12px] text-white/75">per person · quad room</span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className={`${playfair.className} text-[20px] font-bold leading-snug text-gray-900`}>
          <button type="button" onClick={() => onOpen(pkg)} className="text-left transition-colors hover:text-[#006B43]">
            {pkg.title}
          </button>
        </h3>
        <p className="text-[14px] text-[#A87F12]">{pkg.subtitle}</p>

        <ul className="mt-4 space-y-2.5 border-t border-[#F0EBDD] pt-4">
          {hotels.map((s) => (
            <li key={s.place + s.hotel} className="flex items-start gap-3 text-[14px]">
              <Hotel className="mt-0.5 h-4 w-4 shrink-0 text-[#006B43]" />
              <span className="text-gray-700">
                <span className="font-semibold text-gray-900">{s.place}:</span> {s.hotel}
                <span className="text-gray-500"> · {s.detail.replace(" stay", "")}</span>
              </span>
            </li>
          ))}
          <li className="flex items-start gap-3 text-[14px]">
            <Tent className="mt-0.5 h-4 w-4 shrink-0 text-[#006B43]" />
            <span className="text-gray-700">
              <span className="font-semibold text-gray-900">Hajj:</span> Mina, Arafat &amp; Muzdalifah
            </span>
          </li>
        </ul>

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
            href={whatsappLink(whatsappNumber, pkg, null, season)}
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
function PackageModal({ pkg, onClose, whatsappNumber, season }) {
  const [roomKey, setRoomKey] = useState("quad");
  const closeRef = useRef(null);

  useEffect(() => {
    if (!pkg) return;
    setRoomKey("quad");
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
  const room = ROOMS.find((r) => r.key === roomKey);

  return createPortal(
    <div
      className="hp-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hp-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="hp-panel relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-2xl sm:rounded-3xl"
      >
        {/* Header image */}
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
            <span className="rounded-full bg-[#EEC74C] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#012918]">
              {pkg.tier} · Hajj {season}
            </span>
            <h2 id="hp-modal-title" className={`${playfair.className} mt-3 text-[26px] font-bold leading-tight text-white sm:text-[30px]`}>
              {pkg.title}
            </h2>
            <p className="text-[14px] text-white/80">{pkg.subtitle}</p>
          </div>
        </div>

        <div className="p-6">
          <p className="text-[15px] leading-relaxed text-gray-600">{pkg.description}</p>

          {/* Room type + price */}
          <h3 className="mt-6 text-[12px] font-bold uppercase tracking-[0.12em] text-gray-800">
            Package price (per person)
          </h3>
          <div role="radiogroup" aria-label="Room type" className="mt-3 grid grid-cols-3 gap-2.5">
            {ROOMS.map((r) => {
              const active = r.key === roomKey;
              return (
                <button
                  key={r.key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setRoomKey(r.key)}
                  className={`rounded-2xl border-2 px-2 py-3 text-center transition-colors ${
                    active ? "border-[#006B43] bg-[#006B43]/5" : "border-[#EDE6D3] hover:border-[#006B43]/40"
                  }`}
                >
                  <span className={`block text-[13px] font-bold ${active ? "text-[#006B43]" : "text-gray-800"}`}>
                    {r.label} bed
                  </span>
                  <span className="block text-[11px] text-gray-500">{r.note}</span>
                  <span className={`mt-1 block text-[15px] font-extrabold sm:text-[17px] ${active ? "text-[#006B43]" : "text-gray-900"}`}>
                    {usd(pkg.prices[r.key])}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Itinerary */}
          <h3 className="mt-7 text-[12px] font-bold uppercase tracking-[0.12em] text-gray-800">Your itinerary</h3>
          <ol className="mt-4">
            {pkg.stays.map((s, i) => {
              const Icon = stayIcon[s.type];
              const last = i === pkg.stays.length - 1;
              return (
                <li key={s.place + s.hotel} className="relative flex gap-4 pb-5 last:pb-0">
                  {!last && <span className="absolute left-[17px] top-9 h-[calc(100%-36px)] w-px bg-[#EDE6D3]" />}
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEC74C]/15 text-[#A87F12]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="pt-0.5">
                    <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#006B43]">{s.place}</p>
                    <p className="font-semibold text-gray-900">{s.hotel}</p>
                    <p className="text-[13.5px] text-gray-500">{s.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#FAF8F3] px-4 py-3 text-[14px]">
            <Bus className="h-4 w-4 text-[#006B43]" />
            <span className="text-gray-700">
              <span className="font-semibold text-gray-900">Transport:</span> {pkg.transport}
            </span>
          </div>

          {/* Actions */}
          <a
            href={whatsappLink(whatsappNumber, pkg, room, season)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] text-[15px] font-bold text-white shadow-lg shadow-[#25D366]/25 transition-colors hover:bg-[#1EBE59]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Enquire on WhatsApp · {room.label} {usd(pkg.prices[room.key])}
          </a>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[12.5px] text-gray-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#006B43]" />
            No payment needed to enquire
          </p>
        </div>
      </div>

      <style>{`
        @keyframes hpFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes hpUp { from { opacity: 0; transform: translateY(24px) scale(.98) } to { opacity: 1; transform: none } }
        .hp-backdrop { animation: hpFade .2s ease-out both }
        .hp-panel { animation: hpUp .3s cubic-bezier(.22,1,.36,1) both }
        @media (prefers-reduced-motion: reduce) { .hp-backdrop, .hp-panel { animation: none } }
      `}</style>
    </div>,
    document.body
  );
}

/* ─────────────────────────────────────────────
   Section
───────────────────────────────────────────── */
export default function HajjPackages({ season = "2027", whatsappNumber }) {
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  const open = useCallback((pkg) => setSelected(pkg), []);
  const close = useCallback(() => setSelected(null), []);

  // Mobile slider: one card per screen
  const step = () => {
    const track = trackRef.current;
    return track ? track.children[1].offsetLeft - track.children[0].offsetLeft : 1; // card width + gap
  };
  const goTo = (i) => {
    const index = Math.max(0, Math.min(packages.length - 1, i));
    trackRef.current?.scrollTo({ left: index * step(), behavior: "smooth" });
  };
  const onScroll = () => {
    const track = trackRef.current;
    if (track) setActive(Math.round(track.scrollLeft / step()));
  };

  return (
    <section id="packages" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Hajj {season}</p>
            <h2 className={`${playfair.className} mt-2 text-[32px] font-bold leading-tight text-gray-900 sm:text-[42px]`}>
              Our Hajj Packages
            </h2>
            <p className="mt-2 max-w-xl text-[15.5px] text-gray-600">
              Tap any package to see the full itinerary, hotels and prices for quad, triple and double rooms.
            </p>
          </div>

          {/* Mobile arrows */}
          <div className="flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Previous package"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE6D3] bg-white text-[#006B43] shadow-sm transition-colors disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[3.5rem] text-center text-[14px] font-semibold tabular-nums text-gray-500">
              {active + 1} / {packages.length}
            </span>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === packages.length - 1}
              aria-label="Next package"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#006B43] text-white shadow-sm transition-colors disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cards: swipeable slider on mobile, grid on larger screens */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {packages.map((pkg) => (
            <div key={pkg.id} className="w-full shrink-0 snap-center sm:w-auto">
              <PackageCard pkg={pkg} onOpen={open} whatsappNumber={whatsappNumber} season={season} />
            </div>
          ))}
        </div>

        {/* Mobile dots */}
        <div className="mt-4 flex justify-center gap-2 sm:hidden">
          {packages.map((p, i) => (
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

      <PackageModal pkg={selected} onClose={close} whatsappNumber={whatsappNumber} season={season} />
    </section>
  );
}