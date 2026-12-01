"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import {
  ShieldCheck,
  HeartHandshake,
  Plane,
  MapPin,
  Clock,
  BadgeCheck,
  Star,
  ArrowRight,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const FOUNDED = 2015;

/* ─── Reasons ─────────────────────────────────────────── */
// ⚠️ Sirf woh claims rakhein jo sach hain (ATOL/IATA, pilgrims ki tadaad waghera)
const reasons = [
  {
    icon: ShieldCheck,
    title: "ATOL & IATA Certified",
    desc: "Licensed and regulated — your money and journey are protected.",
  },
  {
    icon: Clock,
    title: "Experience You Can Trust",
    desc: `Guiding pilgrims with care since ${FOUNDED}.`,
  },
  {
    icon: MapPin,
    title: "Strong On-Ground Network",
    desc: "Trusted partners in Saudi Arabia for smooth transfers and ziyarat.",
  },
  {
    icon: Plane,
    title: "Great Airline Deals",
    desc: "Affordable, comfortable flights from across the UK.",
  },
  {
    icon: HeartHandshake,
    title: "Personalised Packages",
    desc: "Shaped around your dates, budget and family.",
  },
  {
    icon: BadgeCheck,
    title: "5,000+ Happy Pilgrims",
    desc: "Our reviews speak for themselves.",
  },
];

/* ─── Testimonials ────────────────────────────────────── */
// ⚠️ Yahan apne customers ke ASLI reviews daalein (naam unki ijazat se)
const testimonials = [
  {
    name: "Sister Fatima R.",
    location: "London",
    stars: 5,
    text: "Alhamdulillah, the entire Umrah experience was flawless. The hotel in Makkah was steps from the Haram and the team supported us every step of the way.",
  },
  {
    name: "Brother Tariq M.",
    location: "Birmingham",
    stars: 5,
    text: "I have travelled with three different agencies and Ideal Hajj & Umrah is by far the best. Transparent pricing, beautiful hotels and genuinely caring staff.",
  },
  {
    name: "Sister Ayesha K.",
    location: "Manchester",
    stars: 5,
    text: "From the booking form to landing back home, everything was seamless. The Madinah hotel was stunning and so close to Masjid an-Nabawi.",
  },
  {
    name: "Brother Imran H.",
    location: "Leeds",
    stars: 5,
    text: "Our family of six had a perfect journey. The personalised package suited our budget perfectly. Highly recommended to every family.",
  },
  {
    name: "Sister Zainab A.",
    location: "Glasgow",
    stars: 5,
    text: "Ideal Hajj & Umrah arranged everything — visa, flights, hotels. Truly a blessed experience.",
  },
];

/* ─── Journey map data ────────────────────────────────── */
const stops = [
  { id: "uk", label: "United Kingdom", sub: "Flights from UK airports", x: 84, y: 92, origin: true, lx: -10, ly: 36, anchor: "start" },
  { id: "jed", label: "Jeddah", sub: "Arrival & transfer", x: 300, y: 318, lx: -14, ly: 30, anchor: "end" },
  { id: "mak", label: "Makkah", sub: "Perform Umrah", x: 412, y: 344, lx: 0, ly: 34, anchor: "middle" },
  { id: "mad", label: "Madinah", sub: "Visit Masjid an-Nabawi", x: 404, y: 168, lx: 0, ly: -26, anchor: "middle" },
];

const routes = [
  { id: "r-flight", d: "M84 92 C 150 40, 330 120, 300 318", main: true },
  { id: "r-mak", d: "M300 318 C 330 352, 380 362, 412 344" },
  { id: "r-mad", d: "M412 344 C 470 300, 470 210, 404 168" },
];

const journeySteps = ["Fly from the UK", "Land in Jeddah", "Bus to Makkah", "Bus to Madinah"];

/* One 10s loop: plane UK → Jeddah, then bus Jeddah → Makkah, then bus Makkah → Madinah */
const CYCLE = "10s";

function Bus() {
  return (
    <g transform="translate(-13 -9)">
      <rect x="0" y="0" width="26" height="14" rx="3" fill="#EEC74C" />
      <rect x="2.5" y="2.5" width="5" height="4.5" rx="1" fill="#03251A" />
      <rect x="9" y="2.5" width="5" height="4.5" rx="1" fill="#03251A" />
      <rect x="15.5" y="2.5" width="5" height="4.5" rx="1" fill="#03251A" />
      <rect x="22" y="2.5" width="2.5" height="7" rx="0.8" fill="#03251A" />
      <circle cx="6.5" cy="15" r="2.6" fill="#FFFFFF" stroke="#03251A" strokeWidth="1.2" />
      <circle cx="19.5" cy="15" r="2.6" fill="#FFFFFF" stroke="#03251A" strokeWidth="1.2" />
    </g>
  );
}

// Moves along `path` between `from` and `to` (fractions of the loop) and is hidden the rest of the time
function Traveller({ path, from, to, rotate = "auto", children }) {
  const keyTimes = `0;${from};${to};1`;
  return (
    <g opacity="0">
      <animate
        attributeName="opacity"
        values="0;1;0;0"
        keyTimes={`0;${from};${to};1`}
        dur={CYCLE}
        repeatCount="indefinite"
        calcMode="discrete"
      />
      <animateMotion
        dur={CYCLE}
        repeatCount="indefinite"
        rotate={rotate}
        keyPoints="0;0;1;1"
        keyTimes={keyTimes}
        calcMode="linear"
      >
        <mpath href={path} />
      </animateMotion>
      {children}
    </g>
  );
}

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-[#EEC74C] text-[#EEC74C]" />
      ))}
    </div>
  );
}

/* ─── Animated journey map ────────────────────────────── */
function JourneyMap() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#06301F] via-[#03251A] to-[#0B1F18] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
      {/* dotted grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#EEC74C]/10 blur-3xl" />

      <svg
        viewBox="0 0 520 420"
        role="img"
        aria-label="Your journey: fly from the UK to Jeddah, perform Umrah in Makkah, then visit Madinah"
        className="relative block h-auto w-full"
      >
        <defs>
          <radialGradient id="jm-glow-gold">
            <stop offset="0%" stopColor="#EEC74C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#EEC74C" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="jm-glow-white">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          {routes.map((r) => (
            <path key={r.id} id={r.id} d={r.d} />
          ))}
        </defs>

        {/* routes: faint track + moving gold dashes */}
        {routes.map((r, i) => (
          <g key={r.id}>
            <path d={r.d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <path
              d={r.d}
              fill="none"
              stroke="#EEC74C"
              strokeWidth={r.main ? 2.4 : 2}
              strokeLinecap="round"
              strokeDasharray={r.main ? "8 8" : "4 6"}
              className={animate ? "jm-dash" : ""}
              style={{ animationDelay: `${i * -0.4}s` }}
            />
          </g>
        ))}

        {/* travellers: plane UK → Jeddah, then buses to Makkah and Madinah */}
        {animate && (
          <>
            <Traveller path="#r-flight" from={0.02} to={0.42}>
              <circle r="16" fill="url(#jm-glow-gold)" />
              <path
                d="M10 0 L-6 -3 L-9 -10 L-12 -10 L-10 -2.5 L-14 -2 L-16 -6 L-18 -6 L-17 0 L-18 6 L-16 6 L-14 2 L-10 2.5 L-12 10 L-9 10 L-6 3 Z"
                fill="#FFFFFF"
              />
            </Traveller>
            <Traveller path="#r-mak" from={0.45} to={0.65} rotate="0">
              <circle r="16" fill="url(#jm-glow-gold)" />
              <Bus />
            </Traveller>
            <Traveller path="#r-mad" from={0.68} to={0.98} rotate="0">
              <circle r="16" fill="url(#jm-glow-gold)" />
              <Bus />
            </Traveller>
          </>
        )}

        {/* "by bus" labels on the road legs */}
        <text x="352" y="376" textAnchor="middle" style={{ fill: "rgba(238,199,76,0.85)" }} className="text-[10.5px] font-semibold">
          by bus
        </text>
        <text x="478" y="262" textAnchor="middle" style={{ fill: "rgba(238,199,76,0.85)" }} className="text-[10.5px] font-semibold">
          by bus
        </text>

        {/* stops */}
        {stops.map((s, i) => (
          <g key={s.id}>
            <circle
              cx={s.x}
              cy={s.y}
              r={s.origin ? 26 : 20}
              fill={s.origin ? "url(#jm-glow-gold)" : "url(#jm-glow-white)"}
              className={animate ? "jm-pulse" : ""}
              style={{ animationDelay: `${i * 0.5}s` }}
            />
            <circle cx={s.x} cy={s.y} r={s.origin ? 9 : 7} fill={s.origin ? "#EEC74C" : "#FFFFFF"} />
            {s.origin && <circle cx={s.x} cy={s.y} r="3.5" fill="#03251A" />}
            <text
              x={s.x + s.lx}
              y={s.y + s.ly}
              textAnchor={s.anchor}
              className="fill-white text-[15px] font-bold"
              style={{ fill: s.origin ? "#EEC74C" : "#FFFFFF" }}
            >
              {s.label}
            </text>
            <text
              x={s.x + s.lx}
              y={s.y + s.ly + 16}
              textAnchor={s.anchor}
              className="text-[11px]"
              style={{ fill: "rgba(255,255,255,0.55)" }}
            >
              {s.sub}
            </text>
          </g>
        ))}
      </svg>

      {/* journey steps */}
      <ol className="relative grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/10 px-5 py-4 sm:grid-cols-4 sm:px-6">
        {journeySteps.map((step, i) => (
          <li key={step} className="flex items-center gap-2.5 text-[13px] text-white/75">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEC74C]/15 text-[11px] font-bold text-[#EEC74C] ring-1 ring-[#EEC74C]/30">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ═══ MAIN EXPORT ════════════════════════════════════════ */
export default function WhyChooseUs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerRef.current = setTimeout(() => setActive((p) => (p + 1) % testimonials.length), 5000);
    return () => clearTimeout(timerRef.current);
  }, [active, paused]);

  const goTo = (i) => setActive((i + testimonials.length) % testimonials.length);
  const t = testimonials[active];

  return (
    <>
      {/* ══════════ PART 1 — WHY CHOOSE US ══════════ */}
      <section className="relative isolate overflow-hidden py-20 [clip-path:inset(0)] lg:py-28">
        {/* fixed background photo, kept inside this section */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pics/hajj4.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-20 h-screen w-screen object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-[#002919]/95 via-[#003C24]/90 to-[#002919]/95"
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EEC74C]/70 to-transparent" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:px-12">
          {/* Left — text + reasons */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EEC74C]/40 bg-[#EEC74C]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#EEC74C]">
              <Star className="h-3.5 w-3.5 fill-[#EEC74C] text-[#EEC74C]" />
              Why Choose Us
            </span>
            <h2 className={`${playfair.className} mt-5 text-[34px] font-bold leading-[1.1] text-white sm:text-[44px] lg:text-[50px]`}>
              Your Journey Deserves
              <span className="block text-[#EEC74C]">the Best Care</span>
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/70">
              We are more than a travel agency — we are your partner in one of life&apos;s most sacred
              journeys, from the UK all the way to Makkah and Madinah.
            </p>

            <ul className="mt-9 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              {reasons.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="group flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEC74C]/10 ring-1 ring-[#EEC74C]/25 transition-colors duration-300 group-hover:bg-[#EEC74C] group-hover:text-[#002919]">
                    <Icon className="h-5 w-5 text-[#EEC74C] transition-colors duration-300 group-hover:text-[#002919]" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-white">{title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-white/60">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/umrah"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EEC74C] px-7 text-[15px] font-bold text-[#002919] shadow-lg shadow-[#EEC74C]/20 transition-colors hover:bg-[#F5D46E]"
              >
                Explore Our Packages
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-full border border-white/30 px-7 text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Right — animated journey map */}
          <JourneyMap />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#EEC74C]/70 to-transparent" />

        <style>{`
          @keyframes jmDash { to { stroke-dashoffset: -32; } }
          @keyframes jmPulse { 0%,100% { transform: scale(0.85); opacity: .7 } 50% { transform: scale(1.25); opacity: 1 } }
          .jm-dash { animation: jmDash 1.4s linear infinite; }
          .jm-pulse { transform-box: fill-box; transform-origin: center; animation: jmPulse 2.6s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) { .jm-dash, .jm-pulse { animation: none; } }
        `}</style>
      </section>

      {/* ══════════ PART 2 — TESTIMONIALS ══════════ */}
      <section className="relative overflow-hidden bg-[#FAF8F3] py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-12">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EEC74C]/40 bg-[#EEC74C]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#006B43]">
              <Star className="h-3.5 w-3.5 fill-[#EEC74C] text-[#EEC74C]" />
              Testimonials
            </span>
            <h2 className={`${playfair.className} mt-4 text-[32px] font-bold leading-tight text-gray-900 sm:text-[40px]`}>
              What Our Pilgrims Say
            </h2>
            <p className="mt-3 text-[15.5px] text-gray-600">
              Families from across the UK share their journey with us.
            </p>

            <div className="mt-7 hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E4D6] bg-white text-[#006B43] transition-colors hover:bg-[#006B43] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next review"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#006B43] text-white transition-colors hover:bg-[#00573A]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <figure
              key={active}
              aria-live="polite"
              className="wcu-fade rounded-3xl border border-[#E9E4D6] bg-white p-7 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#006B43]">
                  <Quote className="h-5 w-5 text-white" />
                </span>
                <Stars count={t.stars} />
              </div>
              <blockquote className="mt-5 text-[17px] leading-relaxed text-gray-700">“{t.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#006B43] to-[#00A86B] text-lg font-bold text-white">
                  {t.name.replace(/^(Sister|Brother)\s+/, "").charAt(0)}
                </span>
                <span>
                  <span className="block font-bold text-gray-900">{t.name}</span>
                  <span className="block text-sm text-gray-500">{t.location}, UK</span>
                </span>
              </figcaption>
            </figure>

            <div className="mt-6 flex items-center justify-center gap-2 lg:justify-start">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Review ${i + 1}`}
                  aria-current={i === active ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-[#006B43]" : "w-2.5 bg-[#006B43]/25 hover:bg-[#006B43]/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes wcuFade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
          .wcu-fade { animation: wcuFade .5s ease both; }
          @media (prefers-reduced-motion: reduce) { .wcu-fade { animation: none; } }
        `}</style>
      </section>
    </>
  );
}