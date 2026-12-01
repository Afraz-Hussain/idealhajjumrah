"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Quote, Star, Sun, Users, CalendarHeart, BadgePercent } from "lucide-react";
import { packages } from "./Februarypackage";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const fromPrice = Math.min(...packages.map((p) => p.price));
const gbp = (n) => `£${n.toLocaleString("en-GB")}`;
const waLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/* ═════════════════════════════════════════════
   FebruaryView — banner at the top
═════════════════════════════════════════════ */
export default function FebruaryView({ whatsappNumber }) {
  const chips = [`From ${gbp(fromPrice)} per person`, "8 to 14-night options", "Flights, visa & transport included"];

  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 text-center sm:pb-24 sm:pt-40">
      <Image src="/pics/hajj6.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#012918]/85 via-[#012918]/70 to-[#012918]/90" />

      <span className="inline-flex items-center gap-2 rounded-full border border-[#EEC74C]/40 bg-[#EEC74C]/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#EEC74C] backdrop-blur-sm">
        <CalendarHeart className="h-3.5 w-3.5" />
        February Umrah · From the UK
      </span>
      <h1 className={`${playfair.className} mx-auto mt-5 max-w-3xl text-[38px] font-bold leading-[1.1] text-white sm:text-[56px]`}>
        February Umrah Packages
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
        Cool weather and the February half-term make it a great time for a family Umrah — with flights,
        visa, hotels near the Haram and transport arranged for you.
      </p>

      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {chips.map((c) => (
          <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-sm">
            <Check className="h-3.5 w-3.5 text-[#EEC74C]" />
            {c}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="#packages"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EEC74C] px-7 text-[15px] font-bold text-[#012918] shadow-lg transition-colors hover:bg-[#F5D46E]"
        >
          View packages
          <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href={waLink(whatsappNumber, "Assalamu Alaikum! I would like to know more about your February Umrah packages.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center rounded-full border border-white/40 bg-white/10 px-7 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
        >
          Ask on WhatsApp
        </a>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════
   UmrahGuide — everything below the packages
═════════════════════════════════════════════ */
const experience = [
  "Fly from London, Birmingham, Manchester, Leeds and Glasgow",
  "Direct and connecting flights",
  "Economy to luxury seats",
  "Hotels close to the holy sites",
  "3, 4 and 5-star accommodation",
  "Double, triple and quad-sharing rooms",
];

const reasons = [
  {
    icon: Sun,
    name: "Cool weather",
    days: "Comfortable rituals",
    text: "February is one of the coolest months in Makkah and Madinah, so the walking and rituals are far easier than in summer.",
  },
  {
    icon: Users,
    name: "Half-term break",
    days: "Travel as a family",
    text: "The February half-term lets families travel together without children missing school.",
  },
  {
    icon: BadgePercent,
    name: "Before Ramadan",
    days: "Fewer crowds",
    text: "Quieter than Ramadan and the December holidays — book early for the best hotels near the Haram.",
  },
];

// Apne asli customer reviews yahan add karein
const reviews = [
  {
    name: "Rani Ahmed",
    text: "Really went above and beyond in arranging our Umrah package, from securing the best deals to ensuring smooth transportation for Ziarats and between Makkah and Madina. That kind of exceptional service makes a huge difference in such an important journey!",
  },
];

/* Long-form guide — shown inside the scrollable box */
const guide = [
  {
    id: "intro",
    title: "February Umrah from the UK",
    body: [
      "Planning your Umrah in February? Take advantage of the cooler climate, the half-term school holiday and early booking with family, group and custom packages built around your preferences.",
    ],
    list: [
      "Economy to 5-star packages",
      "Stays of 8, 10 and 14 nights",
      "Hotels close to the Haram in Makkah and Madinah",
      "Flights, visa and transport included",
    ],
  },
  {
    id: "prices",
    title: "Package Prices",
    items: [
      ["3-star economy", "From £690 to £770 per person"],
      ["4-star", "From £730 to £840 per person"],
      ["5-star luxury", "From £900 to £1,200 per person"],
      ["Customised trip", "Priced around your hotels, dates and group size"],
    ],
    note: "Prices may vary based on travel dates and availability.",
  },
  {
    id: "durations",
    title: "Packages at a Glance",
    items: [
      ["8 nights", "Ideal for the February half-term week."],
      ["10 nights", "A balanced stay for families and couples."],
      ["14 nights", "Two weeks for a longer, relaxed pilgrimage."],
    ],
  },
  {
    id: "makkah-hotels",
    title: "Hotels in Makkah",
    items: [
      ["3-star", "Nawazi Watheer, Amjad Al Deafah, Al Kiswah Towers"],
      ["4-star", "Dar Al Eiman Ajyad, Elaf Ajyad"],
      ["5-star", "Mövenpick Hajar Tower, Dar Al Eiman Royal, Anjum Hotel"],
    ],
  },
  {
    id: "madinah-hotels",
    title: "Hotels in Madinah",
    items: [
      ["3-star", "Al Eiman Al Nour, Al Eiman Al Ohud, Al Mukhtara Golden"],
      ["4-star", "Saja Al Madinah, Al Ansar New Palace, Al Eiman Taibah"],
      ["5-star", "Millennium Taiba, Pullman ZamZam, Crowne Plaza"],
    ],
  },
  {
    id: "family-group",
    title: "Family, Group & VIP Packages",
    body: ["Our February packages suit many kinds of travellers. Private tours, airport pickups and upgrades are available on request."],
    list: [
      "Families with children",
      "Friends travelling together",
      "First-time pilgrims looking for guided ziyarat",
      "Couples or VIPs seeking premium comfort",
    ],
  },
  {
    id: "included",
    title: "What's Included",
    list: [
      "Flights and Umrah visa processing",
      "Hotels in Makkah and Madinah near the Haram",
      "Transport between airports, hotels and cities",
      "Optional guided ziyarat tours",
    ],
    note: "Meals are not included in the listed packages — ask us about adding a meal plan.",
  },
];

const faqs = [
  ["Is February a good month for Umrah?", "Yes. The weather is cool and comfortable, crowds are smaller than in Ramadan or December, and the half-term break suits families."],
  ["When is the February half-term?", "It is usually in mid-February, but dates vary by school and local council — check your school's dates before choosing a package."],
  ["When should I book my February Umrah?", "Ideally two to three months ahead, especially if you want to travel during half-term when flights fill quickly."],
  ["Can I get a customised package?", "Yes. You can choose your hotels, number of nights, room sharing and dates — message us on WhatsApp with your preferences."],
  ["What documents are required for an Umrah visa?", "You'll need a passport with enough validity (usually at least six months), a recent photo and a completed application. Requirements can vary by nationality — our team will confirm what you need."],
  ["Are meals included?", "Breakfast and meals are not included in the listed packages. Ask our team about adding a meal plan."],
  ["Is transport included?", "Yes, transport is included in all listed packages. Private transport and guided ziyarat can be added on request."],
];

function ScrollGuide() {
  const boxRef = useRef(null);
  const [activeId, setActiveId] = useState(guide[0].id);
  const [atEnd, setAtEnd] = useState(false);

  const jump = (id) => {
    const box = boxRef.current;
    const el = box?.querySelector(`#guide-${id}`);
    if (box && el) box.scrollTo({ top: el.offsetTop - 16, behavior: "smooth" });
  };

  const onScroll = () => {
    const box = boxRef.current;
    if (!box) return;
    setAtEnd(box.scrollTop + box.clientHeight >= box.scrollHeight - 8);
    let current = guide[0].id;
    for (const g of guide) {
      const el = box.querySelector(`#guide-${g.id}`);
      if (el && el.offsetTop - 40 <= box.scrollTop) current = g.id;
    }
    setActiveId(current);
  };

  useEffect(onScroll, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-10">
      {/* Contents — chips on mobile, side list on desktop */}
      <nav aria-label="February guide contents">
        <p className="mb-3 hidden text-[12px] font-bold uppercase tracking-[0.14em] text-gray-500 lg:block">Contents</p>
        <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {guide.map((g) => {
            const isActive = g.id === activeId;
            return (
              <li key={g.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => jump(g.id)}
                  className={`w-full rounded-full px-3.5 py-1.5 text-left text-[13.5px] font-medium transition-colors lg:rounded-lg lg:border-l-2 lg:px-3 lg:py-2 ${
                    isActive
                      ? "bg-[#006B43] text-white lg:border-[#006B43] lg:bg-[#006B43]/[0.07] lg:text-[#006B43]"
                      : "bg-white text-gray-600 hover:text-[#006B43] lg:border-transparent lg:bg-transparent"
                  }`}
                >
                  {g.title}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Scrollable text */}
      <div className="relative">
        <div
          ref={boxRef}
          onScroll={onScroll}
          tabIndex={0}
          aria-label="February Umrah guide"
          className="guide-scroll relative max-h-[560px] overflow-y-auto rounded-3xl border border-[#EDE6D3] bg-white p-6 outline-none focus-visible:ring-2 focus-visible:ring-[#006B43] sm:p-8"
        >
          {guide.map((g) => (
            <article key={g.id} id={`guide-${g.id}`} className="border-b border-[#F0EBDD] pb-7 pt-1 last:border-0 last:pb-1 [&:not(:first-child)]:pt-7">
              <h3 className={`${playfair.className} text-[22px] font-bold text-gray-900`}>{g.title}</h3>
              {g.body?.map((p) => (
                <p key={p} className="mt-3 text-[15px] leading-[1.75] text-gray-600">
                  {p}
                </p>
              ))}
              {g.items && (
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  {g.items.map(([t, d]) => (
                    <div key={t} className="rounded-2xl bg-[#FAF8F3] p-4">
                      <dt className="font-semibold text-[#006B43]">{t}</dt>
                      <dd className="mt-1 text-[14px] leading-relaxed text-gray-600">{d}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {g.list && (
                <ul className="mt-4 space-y-2">
                  {g.list.map((li) => (
                    <li key={li} className="flex items-center gap-2.5 text-[15px] text-gray-700">
                      <Check className="h-4 w-4 shrink-0 text-[#006B43]" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}
              {g.note && <p className="mt-3 text-[13px] italic text-gray-500">{g.note}</p>}
            </article>
          ))}
        </div>
        {/* Fade hint that there is more to read */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-px bottom-px h-20 rounded-b-3xl bg-gradient-to-t from-white to-transparent transition-opacity duration-300 ${
            atEnd ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>

      <style>{`
        .guide-scroll { scrollbar-width: thin; scrollbar-color: #D4A72C transparent; }
        .guide-scroll::-webkit-scrollbar { width: 6px; }
        .guide-scroll::-webkit-scrollbar-thumb { background: #D4A72C; border-radius: 999px; }
        .guide-scroll::-webkit-scrollbar-track { background: transparent; margin: 20px 0; }
      `}</style>
    </div>
  );
}

function Reviews() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  return (
    <div className="relative rounded-3xl bg-white p-7 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)] sm:p-9">
      <Quote className="h-9 w-9 text-[#EEC74C]" />
      <p key={r.name} className="mt-4 text-[16.5px] italic leading-relaxed text-gray-700">
        “{r.text}”
      </p>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div>
          <p className="font-bold text-gray-900">{r.name}</p>
          <div className="mt-1 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="h-4 w-4 fill-[#EEC74C] text-[#EEC74C]" />
            ))}
          </div>
        </div>
        {reviews.length > 1 && (
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => setI((n) => (n - 1 + reviews.length) % reviews.length)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE6D3] text-[#006B43] hover:bg-[#006B43] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => setI((n) => (n + 1) % reviews.length)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#006B43] text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function FebruaryGuide({ whatsappNumber }) {
  return (
    <>
      {/* Why February */}
      <section className="px-5 pb-16 sm:px-8 lg:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Why February?</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
              A Cool and Calm Time for Umrah
            </h2>
            <p className="mt-3 text-[15.5px] text-gray-600">
              Cool weather, the half-term break and fewer crowds make February a great choice.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reasons.map(({ icon: Icon, name, days, text }) => (
              <div key={name} className="rounded-3xl border border-[#EDE6D3] bg-white p-6 text-center shadow-[0_18px_40px_-30px_rgba(0,0,0,0.35)]">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EEC74C]/15 text-[#A87F12]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className={`${playfair.className} mt-4 text-[21px] font-bold text-gray-900`}>{name}</h3>
                <p className="mt-1 text-[13px] font-bold uppercase tracking-[0.12em] text-[#006B43]">{days}</p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience band */}
      <section className="px-5 sm:px-8">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-[#012918] lg:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#EEC74C]">All year round</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-white sm:text-[36px]`}>
              An Unforgettable Umrah Experience
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              Pray in Masjid al-Haram and Masjid an-Nabawi in a calmer season, with flights, hotels, visa and
              transport arranged for you.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {experience.map((e) => (
                <li key={e} className="flex gap-2.5 text-[14.5px] text-white/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EEC74C]" />
                  {e}
                </li>
              ))}
            </ul>
            <a
              href={waLink(whatsappNumber, "Assalamu Alaikum! I would like help planning a February Umrah.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#EEC74C] px-7 text-[15px] font-bold text-[#012918] transition-colors hover:bg-[#F5D46E]"
            >
              Talk to us today
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative min-h-[260px]">
            <Image src="/pics/hajj4.jpg" alt="Masjid al-Haram in Makkah" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Reviews</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
              What our pilgrims say about us
            </h2>
          </div>
          <Reviews />
        </div>
      </section>

      {/* Scrollable guide */}
      <section className="border-y border-[#EDE6D3] bg-[#F3EFE4]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">February Umrah guide</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
              Everything about February Umrah
            </h2>
            <p className="mt-3 text-[15.5px] text-gray-600">Pick a topic or scroll through the guide.</p>
          </div>
          <ScrollGuide />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">FAQ</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
              Frequently asked questions about February Umrah
            </h2>
            <p className="mt-3 text-[15.5px] text-gray-600">Can&apos;t find your answer? Message us on WhatsApp.</p>
          </div>
          <div className="space-y-3">
            {faqs.map(([q, a], i) => (
              <details
                key={q}
                open={i === 0}
                className="group rounded-2xl border border-[#EDE6D3] bg-white px-5 open:shadow-[0_14px_34px_-22px_rgba(0,0,0,0.35)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-[#A87F12] transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-[15px] leading-relaxed text-gray-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-16 sm:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#006B43] to-[#004A2E] px-6 py-10 text-center sm:px-12 sm:py-12 md:flex md:items-center md:justify-between md:text-left">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#EEC74C]/15 blur-3xl" />
          <div className="relative">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#EEC74C]">Ideal Hajj &amp; Umrah services</p>
            <h2 className={`${playfair.className} mt-2 text-[28px] font-bold leading-tight text-white sm:text-[34px]`}>
              Ready to plan your February Umrah?
            </h2>
            <p className="mt-2 text-[15px] text-white/75">Half-term dates fill quickly — speak to our team today.</p>
          </div>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3 md:mt-0 md:shrink-0">
            <a
              href={waLink(whatsappNumber, "Assalamu Alaikum! I would like help choosing a February Umrah package.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-[#EEC74C] px-7 text-[15px] font-bold text-[#012918] transition-colors hover:bg-[#F5D46E]"
            >
              Talk to us today
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full border border-white/40 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}