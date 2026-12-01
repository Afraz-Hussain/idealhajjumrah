import FebruaryView, { FebruaryGuide } from "./FebruaryView";
import FebruaryPackages from "./Februarypackage.jsx"

export const metadata = {
  title: "February Umrah Packages from the UK | Ideal Hajj & Umrah",
  description:
    "3, 4 and 5-star February Umrah packages from the UK with flights, visa, hotels near the Haram and transport. Cool weather and half-term options for families.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";

export default function FebruaryUmrahPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <FebruaryView whatsappNumber={WHATSAPP_NUMBER} />
      <FebruaryPackages whatsappNumber={WHATSAPP_NUMBER} />
      <FebruaryGuide whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}