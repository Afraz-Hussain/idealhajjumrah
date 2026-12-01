import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { MapPin, Phone, Mail, Clock, Map as MapIcon, ArrowRight } from "lucide-react";
import ContactForm from "./contactForm";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

export const metadata = {
  title: "Contact Us | Ideal Hajj & Umrah",
  description:
    "Contact Ideal Hajj & Umrah for Umrah packages, Hajj, visas and travel questions — call, WhatsApp, email or send us a message.",
};

/* ⚠️ Apni real details yahan update kar lein */
const CONTACT = {
  address: "Office address, City, Pakistan",
  phone: "+92 300 0000000",
  phoneHref: "tel:+923000000000",
  whatsapp: "+92 300 0000000",
  whatsappNumber: "923000000000", // country code first, no "+" or spaces
  email: "info@idealhajjumrah.com",
  hours: ["Monday – Saturday: 9:00 AM – 7:00 PM", "Sunday: Closed"],
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;

function InfoItem({ icon: Icon, title, children }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEC74C]/15 text-[#A87F12]">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className={`${playfair.className} text-[17px] font-bold text-gray-900`}>{title}</h3>
        <div className="mt-1 space-y-0.5 text-[14.5px] leading-relaxed text-gray-600">{children}</div>
      </div>
    </li>
  );
}

const linkClass = "transition-colors hover:text-[#006B43]";

export default function ContactPage() {
  return (
    <main className="bg-[#FAF8F3]">
      {/* ── Banner ── */}
      <section className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden px-5 pb-16 pt-32 text-center sm:min-h-[400px]">
        <Image src="/pics/hajj4.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#012918]/80 via-[#012918]/65 to-[#012918]/85" />
        <div>
          <h1 className={`${playfair.className} text-[38px] font-bold leading-tight text-white sm:text-[52px]`}>
            Contact Our Team
          </h1>
          <p className="mt-3 text-[15px] font-medium text-[#EEC74C] sm:text-[17px]">
            Visit our office or reach out online for Hajj &amp; Umrah assistance
          </p>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-20">
        {/* Left — details */}
        <div>
          <h2 className={`${playfair.className} text-[30px] font-bold leading-tight text-gray-900 sm:text-[36px]`}>
            Get in Touch
          </h2>
          <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-gray-600">
            Whether you have questions about Umrah packages, Hajj, visas or flights,{" "}
            <span className="font-medium text-[#A87F12]">our team is here to help.</span>
          </p>

          <ul className="mt-9 space-y-7">
            <InfoItem icon={MapPin} title="Head Office">
              <p>{CONTACT.address}</p>
            </InfoItem>
            <InfoItem icon={Phone} title="Call Us">
              <p>
                Phone:{" "}
                <a href={CONTACT.phoneHref} className={linkClass}>
                  {CONTACT.phone}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/${CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {CONTACT.whatsapp}
                </a>
              </p>
            </InfoItem>
            <InfoItem icon={Mail} title="Email Us">
              <a href={`mailto:${CONTACT.email}`} className={`${linkClass} break-all`}>
                {CONTACT.email}
              </a>
            </InfoItem>
            <InfoItem icon={Clock} title="Office Hours">
              {CONTACT.hours.map((h) => (
                <p key={h}>{h}</p>
              ))}
            </InfoItem>
          </ul>

          {/* Map card */}
          <div className="mt-10 flex gap-4 rounded-2xl border border-[#EDE6D3] bg-[#F3EFE4] p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#006B43]">
              <MapIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className={`${playfair.className} text-[17px] font-bold text-gray-900`}>Google Maps Location</h3>
              <p className="mt-1 text-[14px] text-gray-600">Visit our office at {CONTACT.address}.</p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-[#A87F12] transition-colors hover:text-[#006B43]"
              >
                Get driving directions
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <ContactForm whatsappNumber={CONTACT.whatsappNumber} headingClass={playfair.className} />
      </section>
    </main>
  );
}