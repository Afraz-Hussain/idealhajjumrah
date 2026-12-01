import NovemberView, { NovemberGuide } from "./NovemberView";
import NovemberPackages from "./NovemberPackages";

export const metadata = {
  title: "November Umrah Packages from the UK | Ideal Hajj & Umrah",
  description:
    "3, 4 and 5-star November Umrah packages from the UK with flights, visa, hotels near the Haram and transport. Comfortable weather, fewer crowds and great value.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";

export default function NovemberUmrahPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <NovemberView whatsappNumber={WHATSAPP_NUMBER} />
      <NovemberPackages whatsappNumber={WHATSAPP_NUMBER} />
      <NovemberGuide whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}