import RamadanView, { RamadanGuide } from "./RamadanView";
import RamadanPackages from "./RamadanPackages";

export const metadata = {
  title: "Ramadan Umrah Packages from the UK | Ideal Hajj & Umrah",
  description:
    "3, 4 and 5-star Ramadan Umrah packages from the UK with flights, visa, hotels near the Haram and transport. Choose your Ashra — including the last ten nights.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";

export default function RamadanUmrahPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <RamadanView whatsappNumber={WHATSAPP_NUMBER} />
      <RamadanPackages whatsappNumber={WHATSAPP_NUMBER} />
      <RamadanGuide whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}