"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Quote, Star, Moon, Sparkles, HeartHandshake } from "lucide-react";
import { packages } from "./RamadanPackages";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const fromPrice = Math.min(...packages.map((p) => p.price));
const gbp = (n) => `£${n.toLocaleString("en-GB")}`;
const waLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/* ═════════════════════════════════════════════
   RamadanView — banner at the top
═════════════════════════════════════════════ */
export default function RamadanView({ whatsappNumber }) {
  const chips = [`From ${gbp(fromPrice)} per person`, "7 to 12-night options", "Flights, visa & transport included"];

  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 text-center sm:pb-24 sm:pt-40">
      <Image src="/pics/hajj6.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#012918]/85 via-[#012918]/70 to-[#012918]/90" />

      <span className="inline-flex items-center gap-2 rounded-full border border-[#EEC74C]/40 bg-[#EEC74C]/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#EEC74C] backdrop-blur-sm">
        <Moon className="h-3.5 w-3.5" />
        Ramadan Umrah · From the UK
      </span>
      <h1 className={`${playfair.className} mx-auto mt-5 max-w-3xl text-[38px] font-bold leading-[1.1] text-white sm:text-[56px]`}>
        Ramadan Umrah Packages
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
        Spend the most blessed month in Makkah and Madinah — with flights from London, Manchester,
        Birmingham and Glasgow, hotels near the Haram and support throughout your journey.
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
          href={waLink(whatsappNumber, "Assalamu Alaikum! I would like to know more about your Ramadan Umrah packages.")}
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

const ashras = [
  {
    icon: Sparkles,
    name: "1st Ashra",
    days: "Days 1–10",
    text: "Begin Ramadan in the holy land with fewer crowds — a peaceful time for prayer and recitation.",
  },
  {
    icon: HeartHandshake,
    name: "2nd Ashra",
    days: "Days 11–20",
    text: "A calm, reflective middle of the month, perfect for seeking Allah's mercy and forgiveness.",
  },
  {
    icon: Moon,
    name: "3rd Ashra",
    days: "Last 10 nights",
    text: "The most sought-after time, with Laylat al-Qadr and extended night prayers in the Haram.",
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
    title: "Umrah in Ramadan",
    body: [
      "Ramadan is the holiest month in the Islamic calendar, making it a special time to perform Umrah. Muslims around the world aspire to visit Makkah and Madinah during this sacred month to seek blessings, forgiveness and closeness to Allah.",
      "Our Ramadan Umrah packages make the journey easy for pilgrims from across the UK, including London, Manchester, Birmingham and Glasgow — with well-planned itineraries, comfortable hotels and guided services.",
    ],
  },
  {
    id: "first-ashra",
    title: "First Ashra Packages",
    body: [
      "The first ten days of Ramadan are a peaceful time to perform Umrah with fewer crowds. Pilgrims can begin Ramadan in the holy land and spend their days in prayer at Masjid al-Haram and Masjid an-Nabawi before the rush of the last ten days.",
    ],
  },
  {
    id: "second-ashra",
    title: "Second Ashra Packages",
    body: [
      "The middle of Ramadan is known for its tranquillity and reflection, making it ideal for seeking Allah's mercy and forgiveness. Our 4-star and 5-star options offer comfortable stays near both holy mosques, with return flights and personal assistance.",
    ],
  },
  {
    id: "third-ashra",
    title: "Third Ashra Packages",
    body: [
      "The last ten nights hold immense significance, with Laylat al-Qadr — the Night of Power — falling within them. Third Ashra packages let you witness the spiritual atmosphere of the final nights in the Grand Mosque and take part in Taraweeh and Qiyam-ul-Layl in Makkah and Madinah.",
      "This is the busiest period of Ramadan, so it is best to book as early as possible.",
    ],
  },
  {
    id: "by-budget",
    title: "Packages for Every Budget",
    items: [
      ["Economy (3-star)", "Affordable shared accommodation, economical flights and reliable transport — without compromising on essential services."],
      ["4-star", "A balance of comfort and value, with well-furnished hotels within reach of Masjid al-Haram and Masjid an-Nabawi."],
      ["5-star", "Luxury hotels close to the holy mosques, premium transport and dedicated assistance throughout."],
      ["All-inclusive", "Everything from visa processing and flights to hotels and guided ziyarat, planned for families, seniors and first-time pilgrims."],
    ],
  },
  {
    id: "short-last-minute",
    title: "Short & Last-Minute Ramadan Umrah",
    body: [
      "Short on time? Choose 3-day, 5-day or 7-day trips that still include return flights, airport assistance and accommodation near the holy mosques.",
      "Decided late? Last-minute Ramadan Umrah packages are available from London, Manchester and Glasgow, subject to availability.",
    ],
  },
  {
    id: "flights",
    title: "Return Flights from the UK",
    body: [
      "Return flights from major UK cities such as London, Manchester, Birmingham and Glasgow are chosen for convenient routes and travel times.",
    ],
    list: ["Direct and connecting flight options", "Flexibility to adjust travel dates where possible", "Airport transfers so your journey starts smoothly"],
  },
  {
    id: "hotels",
    title: "Hotels Near the Haram",
    body: [
      "Staying close to Masjid al-Haram in Makkah and Masjid an-Nabawi in Madinah makes it easy to attend Taraweeh and other Ramadan prayers, with a comfortable room to rest in after a long day of worship.",
    ],
  },
  {
    id: "transfers",
    title: "Transfers & Guided Ziyarat",
    body: [
      "Most packages include airport transfers on arrival in Saudi Arabia and transport between Makkah and Madinah. Guided ziyarat can include sites such as Masjid Quba, Mount Uhud and Masjid Aisha.",
    ],
  },
  {
    id: "visa",
    title: "Umrah Visa Assistance",
    body: [
      "Our team helps with the Umrah visa application so your documents are complete and submitted correctly, leaving you free to focus on your preparation.",
    ],
  },
  {
    id: "early-booking",
    title: "Why Book Early?",
    items: [
      ["Better prices", "Flights and hotels become more expensive as Ramadan approaches — booking early keeps costs under control."],
      ["Your choice of dates", "The last ten nights are the busiest; booking early secures your preferred dates, flights and hotels."],
      ["Less stress", "With everything arranged ahead of time, you can focus on spiritual preparation."],
    ],
  },
];

const faqs = [
  ["Which part of Ramadan is best for Umrah?", "Every part of Ramadan is blessed. The last ten nights are the most sought-after because of Laylat al-Qadr, while the first and second Ashra are usually calmer and more affordable."],
  ["Is Umrah in Ramadan equal to Hajj?", "The Prophet ﷺ said that Umrah in Ramadan is equal to Hajj in reward (Sahih al-Bukhari and Sahih Muslim). It does not replace the obligation of Hajj for those who are able."],
  ["When should I book my Ramadan Umrah?", "As early as possible — ideally several months before Ramadan. Prices rise and availability drops as the month approaches, especially for the last ten nights."],
  ["Are meals included in these packages?", "Breakfast and meals are not included in the packages listed. Ask our team about adding a meal plan for suhoor or iftar."],
  ["Is the Umrah visa included?", "Yes, visa processing is included. Requirements can vary depending on your nationality and country of residence."],
  ["Is transport included?", "Yes, all listed packages include transport. Ask us if you would like private transport or guided ziyarat."],
  ["Can I customise my Ramadan package?", "Yes. You can choose your Ashra, hotels, room sharing and number of nights — message us on WhatsApp with your preferences."],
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
      <nav aria-label="Ramadan guide contents">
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
          aria-label="Ramadan Umrah guide"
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

export function RamadanGuide({ whatsappNumber }) {
  return (
    <>
      {/* Ashras */}
      <section className="px-5 pb-16 sm:px-8 lg:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Choose your time</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
              The Three Ashras of Ramadan
            </h2>
            <p className="mt-3 text-[15.5px] text-gray-600">
              Ramadan is divided into three parts of ten days. Tell us which one you&apos;d like and we&apos;ll plan around it.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ashras.map(({ icon: Icon, name, days, text }) => (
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

      {/* Why Ramadan band */}
      <section className="px-5 sm:px-8">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-[#012918] lg:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#EEC74C]">The blessed month</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-white sm:text-[36px]`}>
              Why Choose Ramadan for Umrah?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              Performing Umrah in Ramadan carries immense reward — the Prophet ﷺ said it is equal to Hajj in
              reward. Praying in Masjid al-Haram and breaking your fast in the holy cities makes the journey
              truly special.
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
              href={waLink(whatsappNumber, "Assalamu Alaikum! I would like help planning my Ramadan Umrah.")}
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
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Ramadan guide</p>
            <h2 className={`${playfair.className} mt-2 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
              Everything about Ramadan Umrah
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
              Frequently asked questions about Ramadan Umrah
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
              Ready to plan your Ramadan Umrah?
            </h2>
            <p className="mt-2 text-[15px] text-white/75">Ramadan places fill quickly — speak to our team today.</p>
          </div>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3 md:mt-0 md:shrink-0">
            <a
              href={waLink(whatsappNumber, "Assalamu Alaikum! I would like help choosing a Ramadan Umrah package.")}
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