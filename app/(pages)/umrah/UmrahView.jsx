"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { packages } from "./UmrahPackages";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const fromPrice = Math.min(...packages.map((p) => p.price));
const gbp = (n) => `£${n.toLocaleString("en-GB")}`;
const waLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/* ═════════════════════════════════════════════
   UmrahView — banner at the top
═════════════════════════════════════════════ */
export default function UmrahView({ season = "2026", whatsappNumber }) {
  const chips = [`From ${gbp(fromPrice)} per person`, "3, 4 & 5-star hotels", "Flights from all UK cities"];

  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 text-center sm:pb-24 sm:pt-40">
      <Image src="/pics/hajj4.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#012918]/85 via-[#012918]/70 to-[#012918]/90" />

      <span className="inline-flex rounded-full border border-[#EEC74C]/40 bg-[#EEC74C]/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#EEC74C] backdrop-blur-sm">
        Umrah {season} · From the UK
      </span>
      <h1 className={`${playfair.className} mx-auto mt-5 max-w-3xl text-[38px] font-bold leading-[1.1] text-white sm:text-[56px]`}>
        Best Umrah Packages {season}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
        All-inclusive Umrah from the UK with flights, visa, hotels near the Haram and transport — choose
        from 7, 10 and 14-night packages.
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
          href={waLink(whatsappNumber, `Assalamu Alaikum! I would like to know more about your Umrah ${season} packages.`)}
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
    id: "tailored",
    title: "Tailored Umrah Packages",
    body: [
      "Selecting the right Umrah package depends on your budget, travel preferences and the level of comfort you want. Ideal Hajj & Umrah offers 3-star, 4-star and 5-star Umrah packages in durations of 7, 10 and 14 days, with flights from cities across the UK.",
    ],
  },
  {
    id: "cheap",
    title: "Cheap Umrah Packages",
    body: [
      `Our affordable Umrah packages are perfect for a meaningful spiritual journey without high costs. Starting from ${gbp(fromPrice)} per person, they include return flights, comfortable accommodation and essential services.`,
      "Travel during key Islamic months such as Ramadan, Muharram or Shawwal — solo, with family or in a group. These packages also suit school holidays and other breaks.",
    ],
  },
  {
    id: "all-inclusive",
    title: "All-Inclusive Umrah Packages",
    body: [
      "Our all-inclusive packages — including December, November, February, October, August, Easter and Umrah after Hajj — cover everything from return flights and accommodation in Makkah and Madinah to airport transfers and guided ziyarat.",
    ],
  },
  {
    id: "couple",
    title: "Couple Umrah Packages",
    body: [
      "For couples who want a peaceful and memorable pilgrimage, choose from departures in Ramadan, Shaban, Rajab, December, April or August. Rooms are arranged for couples, and we take care of every detail — from return flights to airport transfers — so you can focus on worship.",
    ],
  },
  {
    id: "family",
    title: "Family Umrah Packages",
    body: [
      "Family packages are planned around school and work holidays, with options such as February half-term, Easter, Christmas, August summer break and October autumn break.",
      "We arrange family-friendly accommodation, help with travel documents and provide on-ground assistance, so your family can focus on worship together.",
    ],
  },
  {
    id: "short",
    title: "Short Umrah Packages",
    body: [
      "Short on time? Choose 3-day, 5-day or 7-day Umrah packages that still include the essentials for a fulfilling spiritual journey.",
    ],
  },
  {
    id: "ramadan",
    title: "Ramadan Umrah Packages",
    body: [
      "Make the most of the blessed month with 1st, 2nd or 3rd Ashra Ramadan Umrah packages. We provide accommodation near the Haram in Makkah and Madinah, flights from major UK airports, airport transfers and guided ziyarat.",
    ],
  },
  {
    id: "seasonal",
    title: "Umrah by Season",
    items: [
      ["December Umrah", "Travel during the winter holidays with flights from London, Manchester, Birmingham and Glasgow."],
      ["October Umrah", "A quieter time with fewer crowds — ideal for worship and reflection away from peak seasons."],
      ["August Umrah", "Planned for summer travellers, with comfortable accommodation and convenient arrangements in the warmer months."],
      ["Easter Umrah", "Make the most of the Easter school break with family-friendly accommodation and flexible itineraries."],
    ],
  },
  {
    id: "after-hajj",
    title: "Umrah After Hajj",
    body: [
      "If you have completed Hajj and wish to continue your spiritual journey, our Umrah after Hajj packages let you perform Umrah right after Hajj for a smooth and reflective experience.",
    ],
  },
  {
    id: "last-minute",
    title: "Last-Minute Umrah Packages",
    body: [
      "Need to travel soon? Our last-minute packages offer quick travel options from London, Manchester, Birmingham and Glasgow, including flights, accommodation and on-ground support, with double, triple and quad-sharing rooms.",
    ],
  },
  {
    id: "prices",
    title: "Umrah Package Prices",
    body: [
      "The price of an Umrah package depends on hotel rating, travel dates, duration and extra services. 3-star packages offer budget-friendly standard accommodation, 4-star packages offer comfortable mid-range hotels, and 5-star packages give a premium experience.",
    ],
    list: [
      "3-day Umrah package — from £450",
      "4-day Umrah package — from £550",
      "7-day Umrah package — from £655",
      "10-day Umrah package — from £690",
      "15-day Umrah package — from £819",
    ],
    note: "Prices may vary based on travel dates and availability.",
  },
  {
    id: "factors",
    title: "What Affects the Price?",
    items: [
      ["Accommodation", "3-star hotels cost less than 5-star hotels near the Haram."],
      ["Travel season", "Umrah in peak seasons such as Ramadan and December costs more."],
      ["Duration", "Shorter packages cost less than longer stays."],
      ["Flights", "Direct flights and premium airlines increase the overall cost."],
      ["Inclusions", "Guided tours, private transport and meals add to the price."],
    ],
    body: ["Planning ahead and booking early is the best way to secure a well-priced, well-organised Umrah — ask our team about group and family rates."],
  },
];

const faqs = [
  ["Can I book an Umrah package with a single room?", "Yes. Single-room packages are available for those who prefer privacy and comfort. They cost a little more than shared rooms but are ideal for elderly pilgrims or those travelling alone."],
  ["Are triple-sharing rooms available?", "Yes. Triple-sharing rooms let three people share a room, making the package more affordable for families and small groups."],
  ["Can I find Umrah packages with cheap flights?", "Yes. For the best fares, book early or travel outside peak seasons. Ask us about group booking rates."],
  ["Do Umrah packages include guided ziyarat tours?", "Many packages include guided ziyarat to sites such as Jabal al-Noor, Masjid Quba and Jannat al-Baqi. If not included, it can be added on request."],
  ["Is the Umrah visa included in the package?", "Yes, our packages include visa processing. Requirements can vary depending on your nationality and country of residence."],
  ["Can I book an Umrah package for a short duration?", "Yes. Short packages of 3, 5 or 7 days are available for pilgrims with limited time."],
  ["Are meals included in Umrah packages?", "It depends on the package. 4-star and 5-star hotels often include full-board meals, while budget packages may include breakfast only."],
  ["Can I customise my hotel and flight options?", "Yes. You can choose your preferred hotels, flight schedule, room type and extras such as private transport or a longer stay."],
  ["Is it possible to book a last-minute Umrah package?", "Yes, depending on availability and the time of year. Contact us on WhatsApp for the latest options."],
  ["Does the package include transport?", "Most of our packages include airport transfers and transport between Makkah and Madinah. Luxury packages can include private car services."],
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
      <nav aria-label="Guide contents">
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
          aria-label="Umrah guide"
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

export function UmrahGuide({ season = "2026", whatsappNumber }) {
  return (
    <>
      {/* Experience band */}
      <section className="px-5 sm:px-8">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-[#012918] lg:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#EEC74C]">All year round</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-white sm:text-[36px]`}>
              An Unforgettable Umrah Experience
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              Umrah packages are available from January to December, including Muharram to Shawwal, with
              hotel and flight packages from the UK.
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
              href={waLink(whatsappNumber, "Assalamu Alaikum! I would like help planning my Umrah.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#EEC74C] px-7 text-[15px] font-bold text-[#012918] transition-colors hover:bg-[#F5D46E]"
            >
              Talk to us today
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative min-h-[260px]">
            <Image src="/pics/hajj6.jpg" alt="Masjid al-Haram in Makkah" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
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
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Umrah guide</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
              Everything about Umrah packages {season}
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
              Frequently asked questions about Umrah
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
              Ready to plan your Umrah?
            </h2>
            <p className="mt-2 text-[15px] text-white/75">Speak to our team — we&apos;ll find the right package for you.</p>
          </div>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3 md:mt-0 md:shrink-0">
            <a
              href={waLink(whatsappNumber, `Assalamu Alaikum! I would like help choosing an Umrah ${season} package.`)}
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