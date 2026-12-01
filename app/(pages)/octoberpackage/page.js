import OctoberView, { OctoberGuide } from "./OctoberView";
import OctoberPackages from "./OctoberPackages";

export const metadata = {
  title: "October Umrah Packages from the UK | Ideal Hajj & Umrah",
  description:
    "3, 4 and 5-star October Umrah packages from the UK with flights, visa, hotels near the Haram and transport. Milder weather, fewer crowds and half-term options.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";

export default function OctoberUmrahPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <OctoberView whatsappNumber={WHATSAPP_NUMBER} />
      <OctoberPackages whatsappNumber={WHATSAPP_NUMBER} />
      <OctoberGuide whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}