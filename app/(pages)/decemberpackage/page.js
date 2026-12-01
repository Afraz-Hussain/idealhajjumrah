import DecemberView, { DecemberGuide } from "./DecemberView";
import DecemberPackages from "./DecemberPackages";

export const metadata = {
  title: "December Umrah Packages from the UK | Ideal Hajj & Umrah",
  description:
    "3, 4 and 5-star December Umrah packages from the UK with flights, visa, hotels near the Haram and transport. Travel over the winter, Christmas and New Year holidays.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";

export default function DecemberUmrahPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <DecemberView whatsappNumber={WHATSAPP_NUMBER} />
      <DecemberPackages whatsappNumber={WHATSAPP_NUMBER} />
      <DecemberGuide whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}