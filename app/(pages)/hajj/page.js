import HajjView, { HajjGuide } from "./HajjView";
import HajjPackages from "./HajjPackages";

export const metadata = {
  title: "Hajj Packages 2027 from the UK | Ideal Hajj & Umrah",
  description:
    "Explore Hajj 2027 packages — budget to platinum, with hotels in Makkah and Madinah, Azizia stays, private transport and quad, triple and double room prices.",
};

/* ⚠️ Apna WhatsApp number yahan daalein — country code first, no "+" or spaces */
const WHATSAPP_NUMBER = "447000000000";
const SEASON = "2027";

export default function HajjPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <HajjView season={SEASON} whatsappNumber={WHATSAPP_NUMBER} />
      <HajjPackages season={SEASON} whatsappNumber={WHATSAPP_NUMBER} />
      <HajjGuide season={SEASON} whatsappNumber={WHATSAPP_NUMBER} />
    </main>
  );
}