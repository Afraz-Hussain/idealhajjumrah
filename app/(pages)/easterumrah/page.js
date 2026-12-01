import EasterView, { EasterGuide } from "./EasterView";
import EasterPackages from "./EasterPackages";

export const metadata = {
  title: "Easter Umrah Packages from the UK | Ideal Hajj & Umrah",
  description:
    "Family-friendly 3, 4 and 5-star Easter Umrah packages from the UK with flights, visa, hotels near the Haram and transport. 7 to 14-night options.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";

export default function EasterUmrahPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <EasterView whatsappNumber={WHATSAPP_NUMBER} />
      <EasterPackages whatsappNumber={WHATSAPP_NUMBER} />
      <EasterGuide whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}