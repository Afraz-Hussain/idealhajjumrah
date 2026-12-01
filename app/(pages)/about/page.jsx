import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { Target, Eye, Compass, PackageCheck, Headphones, Receipt } from "lucide-react";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

export const metadata = {
  title: "About Us | Ideal Hajj & Umrah",
  description:
    "Learn about Ideal Hajj & Umrah — our story, our mission and why pilgrims trust us to plan their Hajj and Umrah journeys.",
};

/* ─────────────────────────────────────────────
   ⚠️ Content — apni company ki asli details yahan likhein
───────────────────────────────────────────── */
const story = [
  "Ideal Hajj & Umrah was founded with a simple promise: to make the journey to Makkah and Madinah peaceful, well-organised and within reach for every family. From your first enquiry to your return home, our team takes care of the details so you can focus on your worship.",
  "We specialise in Umrah packages, Hajj arrangements, visas, flights and hotels close to the Haram. By combining years of pilgrimage experience with honest advice and personal care, we help pilgrims travel with confidence and peace of mind.",
];

const mission = {
  title: "Our Mission",
  text: "To deliver well-planned, transparent and comfortable Hajj and Umrah journeys — with clear pricing, trusted hotels and support at every step.",
};

const vision = {
  title: "Our Vision",
  text: "To be the most trusted name for pilgrims, known for honest service, caring guidance and journeys that families remember for a lifetime.",
};

const reasons = [
  {
    icon: Compass,
    title: "Pilgrimage Expertise",
    text: "Our team knows Makkah and Madinah well — from the best hotels near the Haram to planning your rituals step by step.",
  },
  {
    icon: PackageCheck,
    title: "Tailored Packages",
    text: "Economy to luxury, families to groups — every package is shaped around your dates, budget and comfort.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    text: "A real person to call or WhatsApp before you fly, while you are in Saudi Arabia and after you return.",
  },
  {
    icon: Receipt,
    title: "Transparent Pricing",
    text: "Clear quotes with no hidden fees, so you know exactly what is included before you book.",
  },
];

// Sirf woh accreditations rakhein jo aap ki company ke paas waqai hain (ATOL number bhi add kar sakte hain)
const accreditations = [
  {
    badge: "ATOL Protected",
    title: "ATOL Protected Holidays",
    text: "Flight-inclusive packages are protected under the ATOL scheme, run by the UK Civil Aviation Authority.",
  },
  {
    badge: "IATA Accredited",
    title: "IATA Accredited Agent",
    text: "Accredited by the International Air Transport Association to issue airline tickets with trusted carriers.",
  },
];

/* ─────────────────────────────────────────────
   Small pieces
───────────────────────────────────────────── */
function SectionHeading({ title, subtitle }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className={`${playfair.className} text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-[15px] text-gray-500">{subtitle}</p>}
    </div>
  );
}

function IconBadge({ icon: Icon }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEC74C]/15 text-[#A87F12]">
      <Icon className="h-5 w-5" />
    </span>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <main className="bg-[#FAF8F3]">
      {/* ── Banner ── */}
      <section className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden px-5 pb-16 pt-32 text-center sm:min-h-[400px]">
        <Image
          src="/pics/hajj6.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#012918]/80 via-[#012918]/65 to-[#012918]/85" />
        <div>
          <h1 className={`${playfair.className} text-[38px] font-bold leading-tight text-white sm:text-[52px]`}>
            Our Journey &amp; Legacy
          </h1>
          <p className="mt-3 text-[15px] font-medium text-[#EEC74C] sm:text-[17px]">
            Built on trust, dedicated to every pilgrim
          </p>
        </div>
      </section>

      {/* ── Company story + mission / vision ── */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#A87F12]">Company Story</p>
          <h2 className={`${playfair.className} mt-3 text-[30px] font-bold leading-tight text-gray-900 sm:text-[38px]`}>
            Your Trusted Hajj &amp; Umrah Travel Partner
          </h2>
          <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-gray-600">
            {story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {[
            { ...mission, icon: Target },
            { ...vision, icon: Eye },
          ].map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-2xl border border-[#EDE6D3] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]"
            >
              <IconBadge icon={item.icon} />
              <div>
                <h3 className={`${playfair.className} text-[19px] font-bold text-gray-900`}>{item.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-gray-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why choose us ── */}
      <section className="border-y border-[#EDE6D3] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            title="Why Choose Ideal Hajj & Umrah?"
            subtitle="The care and standards that set our journeys apart"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="flex flex-col items-center rounded-2xl border border-[#EDE6D3] bg-[#FAF8F3] p-6 text-center transition-shadow duration-300 hover:shadow-[0_14px_34px_-18px_rgba(0,0,0,0.3)]"
              >
                <IconBadge icon={r.icon} />
                <h3 className={`${playfair.className} mt-4 text-[18px] font-bold text-gray-900`}>{r.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Accreditations ── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading
            title="Verified Accreditations"
            subtitle="Book with confidence — your journey is in safe hands"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {accreditations.map((a, i) => (
              <div
                key={a.title}
                className="rounded-2xl border border-[#EDE6D3] bg-white p-7 text-center shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]"
              >
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
                    i % 2 === 0 ? "bg-[#006B43]/10 text-[#006B43]" : "bg-[#EEC74C]/20 text-[#8A6A12]"
                  }`}
                >
                  {a.badge}
                </span>
                <h3 className={`${playfair.className} mt-4 text-[20px] font-bold text-gray-900`}>{a.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-gray-600">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}