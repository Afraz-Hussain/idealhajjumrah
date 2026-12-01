"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { ChevronDown, CheckCircle2 } from "lucide-react";

/* Headline font — move to app/layout.js if you want it site-wide */
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700", "800"], display: "swap" });

const AUTOPLAY_MS = 6000;

const slides = [
  {
    id: 1,
    image: "/pics/hajj4.jpg",
    badge: "Your spiritual journey begins here",
    line1: "Experience the",
    line2: "Beauty of Umrah.",
    description:
      "Carefully planned Umrah packages with comfortable stays and dedicated support — from your departure to your return.",
  },
  {
    id: 2,
    image: "/pics/hajj6.jpg",
    badge: "A journey of faith & peace",
    line1: "Find Peace in the",
    line2: "Holy Cities.",
    description:
      "Visit the blessed cities of Makkah and Madinah with thoughtfully arranged travel, hotels and personal assistance.",
  },
  {
    id: 3,
    image: "/pics/slider1.jpg",
    badge: "Make your dream journey a reality",
    line1: "Your Journey,",
    line2: "Our Care.",
    description:
      "Let our team make your pilgrimage comfortable, meaningful and stress-free — planned around your family and your dates.",
  },
];

const tabs = ["Umrah", "Hajj"];

const airports = [
  "London Heathrow",
  "London Gatwick",
  "Manchester",
  "Birmingham",
  "Leeds Bradford",
  "Newcastle",
  "Glasgow",
  "Edinburgh",
];

const hotels = ["3 Star", "4 Star", "5 Star"];

const initialForm = {
  airport: "",
  date: "",
  makkahNights: "7",
  madinahNights: "5",
  hotel: "",
  rooms: "1",
  adults: "1",
  children: "0",
  infants: "0",
  phone: "",
  email: "",
};

const pad = (n) => String(n).padStart(2, "0");

/* ── shared styles ── */
const labelClass = "mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gray-800";
const fieldClass =
  "h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-[15px] text-gray-900 outline-none transition-colors placeholder:text-gray-400 hover:border-gray-300 focus:border-[#006B43] focus:ring-4 focus:ring-[#006B43]/10";

function Field({ label, children }) {
  return (
    <label className="block min-w-0">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

function Select({ label, placeholder, options, value, ...props }) {
  return (
    <Field label={label}>
      <span className="relative block">
        <select
          {...props}
          value={value}
          className={`${fieldClass} cursor-pointer appearance-none pr-10 ${value ? "" : "text-gray-400"}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-gray-900">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
      </span>
    </Field>
  );
}

function NumberField({ label, min = 0, max = 30, ...props }) {
  return (
    <Field label={label}>
      <input type="number" inputMode="numeric" min={min} max={max} {...props} className={fieldClass} />
    </Field>
  );
}

/* ────────────────────────────
   Booking Form
──────────────────────────── */
function BookingForm() {
  const [tab, setTab] = useState("Umrah");
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    setToday(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, []);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // TODO: send { type: tab, ...form } to your API / email service
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
    setForm(initialForm);
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-[28px] bg-white/95 px-6 py-16 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] backdrop-blur">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#006B43]/10 text-[#006B43]">
          <CheckCircle2 size={28} />
        </span>
        <h3 className="mt-4 text-[20px] font-bold text-gray-900">Request received</h3>
        <p className="mt-2 max-w-[280px] text-[14px] leading-relaxed text-gray-500">
          Our team will contact you shortly with your {tab} package details.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-[#006B43]/30 px-6 py-2.5 text-[14px] font-semibold text-[#006B43] transition-colors hover:bg-[#006B43] hover:text-white"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] bg-white/95 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] backdrop-blur sm:p-6"
    >
      {/* Tabs */}
      <div className="mb-5 flex gap-2" role="tablist" aria-label="Package type">
        {tabs.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t)}
              className={`h-11 rounded-full px-6 text-[15px] font-semibold transition-colors ${
                active ? "bg-[#006B43] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Select
            label="Flying from"
            placeholder="Select airport"
            name="airport"
            value={form.airport}
            onChange={update}
            options={airports}
            required
          />
          <Field label="Departure">
            <input
              type="date"
              name="date"
              min={today || undefined}
              value={form.date}
              onChange={update}
              required
              className={`${fieldClass} [color-scheme:light] ${form.date ? "" : "text-gray-400"}`}
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <NumberField label="Makkah nights" name="makkahNights" min={1} value={form.makkahNights} onChange={update} required />
          <NumberField label="Madinah nights" name="madinahNights" value={form.madinahNights} onChange={update} required />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Hotel"
            placeholder="Any rating"
            name="hotel"
            value={form.hotel}
            onChange={update}
            options={hotels}
          />
          <NumberField label="Rooms" name="rooms" min={1} max={10} value={form.rooms} onChange={update} required />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <NumberField label="Adults" name="adults" min={1} max={20} value={form.adults} onChange={update} required />
          <NumberField label="Children" name="children" max={10} value={form.children} onChange={update} />
          <NumberField label="Infants" name="infants" max={6} value={form.infants} onChange={update} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Phone">
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+44 7700 900000"
              value={form.phone}
              onChange={update}
              required
              className={fieldClass}
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={update}
              required
              className={fieldClass}
            />
          </Field>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#C9961F] text-[16px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(201,150,31,0.9)] transition-colors hover:bg-[#B5851A] disabled:opacity-80"
      >
        {status === "sending" && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        )}
        {status === "sending" ? "Sending…" : `Get My ${tab} Quote`}
      </button>
    </form>
  );
}

/* ────────────────────────────
   Hero Section
──────────────────────────── */
export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [current, paused, next]);

  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  const slide = slides[current];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured journeys"
      className="relative w-full overflow-hidden bg-[#0B2A1F]"
    >
      {/* Background slides */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          aria-hidden={i !== current}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Light overlay — keeps the photo visible, text readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-32 sm:px-8 lg:min-h-[820px] lg:grid-cols-[1fr_520px] lg:gap-12 lg:px-12 lg:pt-36">
        {/* Left — text */}
        <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div key={current} className="hero-fade">
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A6A12] shadow-sm sm:text-[12px]">
              {slide.badge}
            </span>

            <h1
              className={`${playfair.className} mt-6 text-[42px] font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-[58px] lg:text-[66px]`}
            >
              {slide.line1}
              <span className="block text-[#E3B23C]">{slide.line2}</span>
            </h1>

            <p className="mt-6 max-w-[34rem] text-[17px] font-medium leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)] sm:text-[19px]">
              {slide.description}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/umrah"
              className="inline-flex h-14 items-center rounded-full bg-[#006B43] px-8 text-[16px] font-bold text-white shadow-lg transition-colors hover:bg-[#00573A]"
            >
              Explore Packages
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-14 items-center rounded-full border border-white/50 bg-white/15 px-8 text-[16px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>

        {/* Right — form */}
        <div
          id="booking"
          className="mx-auto w-full max-w-[520px]"
          onFocus={() => setPaused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
        >
          <BookingForm />
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute inset-x-0 bottom-7 z-10 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            className="py-2"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-300 ${
                i === current ? "w-10 bg-white" : "w-6 bg-white/45 hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </div>

      <style>{`
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: none; }
        }
        .hero-fade { animation: heroFade 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) { .hero-fade { animation: none; } }
      `}</style>
    </section>
  );
}