import Image from "next/image";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import {
  BedDouble,
  Bus,
  Hotel,
  HeartHandshake,
  Check,
  Plane,
  Clock3,
  CalendarRange,
  CalendarDays,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

/* ═════════════════════════════════════════════
   HajjView — banner at the top of the page
═════════════════════════════════════════════ */
const highlights = [
  { icon: BedDouble, title: "Quad, triple & double", text: "Room options for every budget" },
  { icon: Hotel, title: "Makkah & Madinah hotels", text: "Stays close to the Haram" },
  { icon: Bus, title: "Private transport", text: "Comfortable travel throughout" },
  { icon: HeartHandshake, title: "Guidance at every step", text: "Support before, during and after" },
];

export default function HajjView({ season = "2027", whatsappNumber }) {
  return (
    <>
      <section className="relative isolate overflow-hidden px-5 pb-28 pt-36 text-center sm:pb-32 sm:pt-44">
        <Image src="/pics/hajj6.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#012918]/85 via-[#012918]/70 to-[#012918]/90" />

        <span className="inline-flex rounded-full border border-[#EEC74C]/40 bg-[#EEC74C]/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#EEC74C] backdrop-blur-sm">
          Hajj {season} · From the UK
        </span>
        <h1 className={`${playfair.className} mx-auto mt-5 max-w-3xl text-[40px] font-bold leading-[1.1] text-white sm:text-[58px]`}>
          Hajj Packages {season}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
          Carefully planned Hajj journeys with hotels near the Haram, Azizia stays, the five days of Hajj
          and private transport — guided by our team at every step.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#packages"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EEC74C] px-7 text-[15px] font-bold text-[#012918] shadow-lg transition-colors hover:bg-[#F5D46E]"
          >
            View packages
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Assalamu Alaikum! I would like to know more about your Hajj ${season} packages.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full border border-white/40 bg-white/10 px-7 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            Ask on WhatsApp
          </a>
        </div>
      </section>

      {/* Highlights bar — overlaps the banner */}
      <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-5 sm:px-8">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-[#EDE6D3] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3 bg-white p-4 sm:p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEC74C]/15 text-[#A87F12]">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[14px] font-bold leading-tight text-gray-900 sm:text-[15px]">{title}</span>
                <span className="mt-0.5 hidden text-[13px] text-gray-500 sm:block">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ═════════════════════════════════════════════
   HajjGuide — information, prices & FAQ (below the packages)
═════════════════════════════════════════════ */
const packageTypes = [
  {
    title: "Economy",
    points: ["Affordable 3-star hotel accommodation", "Economy class flights from the UK", "Shared transportation in Saudi Arabia", "Essential guidance for Hajj rituals"],
  },
  {
    title: "Standard",
    points: ["4-star hotels within a short distance of the Haram", "Private air-conditioned transport", "Professional guides for Hajj rituals", "Full-board meal plans"],
  },
  {
    title: "Luxury & VIP",
    points: ["5-star hotels near Masjid al-Haram & Masjid an-Nabawi", "Business or first-class flights", "VIP transport and personal assistance", "Premium tents in Mina & Arafat"],
  },
  {
    title: "Non-Shifting",
    points: ["Stay in Makkah and Madinah without relocating", "5-star accommodation near the holy mosques", "Ideal for elderly pilgrims and those who prefer comfort"],
  },
  {
    title: "Shifting",
    points: ["Temporary stay in Azizia before moving closer to the Haram", "More cost-effective than non-shifting packages", "Ideal for budget-conscious pilgrims"],
  },
];

const durations = [
  { icon: Clock3, title: "Short Hajj", days: "14–16 days", text: "Perfect for those with time constraints." },
  { icon: CalendarRange, title: "Standard Hajj", days: "20–25 days", text: "A balanced schedule with comfortable arrangements." },
  { icon: CalendarDays, title: "Extended Hajj", days: "28–30 days", text: "For those seeking a longer spiritual stay." },
];

const cities = [
  { city: "London", text: "Departures from Heathrow and Gatwick, with direct and connecting flights." },
  { city: "Manchester", text: "Convenient departures with standard and VIP packages available." },
  { city: "Birmingham", text: "Direct and indirect flight options with 3-star to 5-star stays." },
  { city: "Other UK cities", text: "Flights also available from Glasgow, Edinburgh, Newcastle and more." },
];

const included = [
  "Hajj visa processing",
  "Return flights from the UK to Saudi Arabia",
  "Hotels in Makkah and Madinah",
  "Airport transfers and intercity transport",
  "Mina & Arafat tents",
  "Guided ziyarat in Makkah & Madinah",
  "Religious guidance from scholars",
  "Optional meals, private assistance & travel insurance",
];

const estimates = [
  { type: "Economy", price: "£5,500 – £6,500" },
  { type: "Standard", price: "£7,000 – £9,500" },
  { type: "Luxury", price: "£10,000 – £15,000" },
  { type: "VIP", price: "£15,000 – £20,000+" },
];

const faqs = [
  {
    q: "How do UK pilgrims book Hajj?",
    a: "UK pilgrims book their Hajj place through the official Nusuk Hajj platform run by Saudi Arabia's Ministry of Hajj and Umrah. Our team can guide you through registration, help you compare packages and prepare for your journey.",
  },
  {
    q: "When should I start planning my Hajj?",
    a: "We recommend planning at least 6–12 months ahead. Registration dates are announced on the Nusuk Hajj platform, so it helps to have your documents and budget ready early.",
  },
  {
    q: "Is travel insurance required for Hajj?",
    a: "It is not always mandatory, but it is highly recommended for health and emergency cover.",
  },
  {
    q: "Are meals included in the package?",
    a: "Full-board meal plans are included in most of our packages. Check the package details or ask our team on WhatsApp.",
  },
  {
    q: "What is the best Hajj package for first-time pilgrims?",
    a: "For most first-time pilgrims we recommend a standard non-shifting package for comfort and convenience.",
  },
];

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">{eyebrow}</p>}
      <h2 className={`${playfair.className} mt-2 text-[28px] font-bold leading-tight text-gray-900 sm:text-[36px]`}>
        {title}
      </h2>
      {text && <p className="mt-3 text-[15.5px] leading-relaxed text-gray-600">{text}</p>}
    </div>
  );
}

export function HajjGuide({ season = "2027", whatsappNumber }) {
  return (
    <>
      {/* Intro + package types */}
      <section className="border-t border-[#EDE6D3] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionTitle
            eyebrow="Your Hajj guide"
            title={`Hajj Packages ${season} from the UK`}
            text="Hajj is the most sacred journey for Muslims, fulfilling the fifth pillar of Islam. Choosing the right package makes your pilgrimage comfortable and stress-free — here is everything you need to know about package types, durations, what's included and costs."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packageTypes.map((t, i) => (
              <div key={t.title} className="rounded-2xl border border-[#EDE6D3] bg-[#FAF8F3] p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#006B43] text-[13px] font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className={`${playfair.className} text-[20px] font-bold text-gray-900`}>{t.title} Hajj</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[14.5px] text-gray-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#006B43]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Durations + departure cities */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionTitle eyebrow="Durations" title="How long is a Hajj package?" />
            <ul className="mt-8 space-y-4">
              {durations.map(({ icon: Icon, title, days, text }) => (
                <li key={title} className="flex items-center gap-4 rounded-2xl border border-[#EDE6D3] bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEC74C]/15 text-[#A87F12]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{title}</p>
                    <p className="text-[14px] text-gray-600">{text}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#006B43]/10 px-3 py-1 text-[13px] font-bold text-[#006B43]">
                    {days}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionTitle eyebrow="Departures" title="Departure cities in the UK" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {cities.map(({ city, text }) => (
                <li key={city} className="rounded-2xl border border-[#EDE6D3] bg-white p-5">
                  <p className="flex items-center gap-2 font-bold text-gray-900">
                    <Plane className="h-4 w-4 text-[#A87F12]" />
                    {city}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-gray-600">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Included + estimated prices */}
      <section className="bg-[#012918] py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#EEC74C]">What&apos;s included</p>
            <h2 className={`${playfair.className} mt-2 text-[28px] font-bold leading-tight sm:text-[36px]`}>
              A typical Hajj package includes
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl bg-white/5 px-4 py-3 text-[14.5px] text-white/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EEC74C]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-6 text-gray-900 sm:p-8">
            <h3 className={`${playfair.className} text-[24px] font-bold`}>Estimated prices</h3>
            <p className="mt-1 text-[14px] text-gray-500">Per person, by package type</p>
            <table className="mt-6 w-full text-left text-[15px]">
              <tbody>
                {estimates.map((e) => (
                  <tr key={e.type} className="border-b border-[#F0EBDD] last:border-0">
                    <td className="py-3.5 font-medium text-gray-700">{e.type}</td>
                    <td className="py-3.5 text-right font-bold text-[#006B43]">{e.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[12.5px] leading-relaxed text-gray-500">
              Prices may vary based on flight availability, hotel selection and demand.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <SectionTitle
            eyebrow="FAQ"
            title="Frequently asked questions about Hajj"
            text="Can't find your answer? Message our team on WhatsApp and we'll help."
          />
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-2xl border border-[#EDE6D3] bg-white px-5 open:shadow-[0_14px_34px_-22px_rgba(0,0,0,0.35)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-[#A87F12] transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-[15px] leading-relaxed text-gray-600">{f.a}</p>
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
              Ready to plan your Hajj {season}?
            </h2>
            <p className="mt-2 text-[15px] text-white/75">Speak to our team — we&apos;ll help you choose the right package.</p>
          </div>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3 md:mt-0 md:shrink-0">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                `Assalamu Alaikum! I would like help choosing a Hajj ${season} package.`
              )}`}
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