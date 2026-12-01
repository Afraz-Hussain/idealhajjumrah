import UmrahView, { UmrahGuide } from "./UmrahView";
import UmrahPackages from "./UmrahPackages";

export const metadata = {
  title: "Best Umrah Packages from the UK | Ideal Hajj & Umrah",
  description:
    "All-inclusive 3, 4 and 5-star Umrah packages from the UK with flights, visa, hotels in Makkah and Madinah and transport. 7, 10 and 14-night options.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";


export default function UmrahPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <UmrahView  whatsappNumber={WHATSAPP_NUMBER} />
      <UmrahPackages  whatsappNumber={WHATSAPP_NUMBER} />
      <UmrahGuide  whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}