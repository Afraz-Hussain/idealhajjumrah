"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";

const subjects = [
  "General Travel Query",
  "Umrah Package",
  "Hajj Package",
  "Visa Help",
  "Flights & Hotels",
  "Custom / Family Package",
];

const initialForm = { name: "", whatsapp: "", email: "", subject: subjects[0], message: "" };

const labelClass = "mb-1.5 block text-[12px] font-bold uppercase tracking-[0.08em] text-gray-800";
const fieldClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 text-[15px] text-gray-900 outline-none transition-colors placeholder:text-gray-400 hover:border-gray-300 focus:border-[#006B43] focus:ring-4 focus:ring-[#006B43]/10";

function Required() {
  return (
    <span className="text-[#C9961F]" aria-hidden="true">
      {" "}*
    </span>
  );
}

export default function ContactForm({ whatsappNumber, headingClass = "" }) {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    // Build a tidy WhatsApp message from the form
    const text = [
      "Assalamu Alaikum!",
      "",
      `*Name:* ${form.name}`,
      `*WhatsApp:* ${form.whatsapp}`,
      ...(form.email ? [`*Email:* ${form.email}`] : []),
      `*Subject:* ${form.subject}`,
      "",
      form.message,
    ].join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");

    // TODO (optional): also send `form` to your email / CRM API here

    setSent(true);
    setForm(initialForm);
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] ring-1 ring-black/5 sm:p-8">
      {sent ? (
        <div className="flex flex-col items-center py-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#006B43]/10 text-[#006B43]">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h2 className={`${headingClass} mt-5 text-[24px] font-bold text-gray-900`}>Message ready in WhatsApp</h2>
          <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-gray-600">
            We&apos;ve opened WhatsApp with your message. Just press send and our team will reply to you
            there.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-6 rounded-full border border-[#006B43]/30 px-6 py-2.5 text-[14px] font-semibold text-[#006B43] transition-colors hover:bg-[#006B43] hover:text-white"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2 className={`${headingClass} text-[26px] font-bold text-gray-900`}>Send a Message</h2>
          <p className="mt-1.5 text-[14px] leading-relaxed text-gray-500">
            Fill in the form below and it will open in WhatsApp, ready to send to our team.
          </p>

          <div className="mt-7 space-y-5">
            <div>
              <label htmlFor="cf-name" className={labelClass}>
                Full name<Required />
              </label>
              <input
                id="cf-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={update}
                className={`${fieldClass} h-12`}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-whatsapp" className={labelClass}>
                  WhatsApp number<Required />
                </label>
                <input
                  id="cf-whatsapp"
                  name="whatsapp"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="e.g. +92 300 1234567"
                  value={form.whatsapp}
                  onChange={update}
                  className={`${fieldClass} h-12`}
                />
              </div>
              <div>
                <label htmlFor="cf-email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. name@example.com"
                  value={form.email}
                  onChange={update}
                  className={`${fieldClass} h-12`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="cf-subject" className={labelClass}>
                Inquiry subject
              </label>
              <div className="relative">
                <select
                  id="cf-subject"
                  name="subject"
                  value={form.subject}
                  onChange={update}
                  className={`${fieldClass} h-12 cursor-pointer appearance-none pr-10`}
                >
                  {subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            <div>
              <label htmlFor="cf-message" className={labelClass}>
                Message details<Required />
              </label>
              <textarea
                id="cf-message"
                name="message"
                required
                rows={5}
                placeholder="Tell us your travel dates, number of travellers and any questions…"
                value={form.message}
                onChange={update}
                className={`${fieldClass} resize-y py-3`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#E3B23C] to-[#C9961F] text-[15px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(201,150,31,0.9)] transition-opacity hover:opacity-95"
          >
            Send Message on WhatsApp
          </button>
        </form>
      )}
    </div>
  );
}