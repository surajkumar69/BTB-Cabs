import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BrandLogo } from "@/components/BrandLogo";
import { CabsPageClient } from "@/components/CabsPageClient";

export const metadata: Metadata = {
  title: `BTB Cabs — Cab Booking & Fleet in Patna | ${BUSINESS_INFO.name}`,
  description:
    "Book Tempo Traveller, Innova Crysta, Innova Hycross, Fortuner, Ertiga, Scorpio, Kia Carens, Dzire, Aura, Tigor, and XL6 in Patna with BTB Cabs. WhatsApp: 9693136600.",
};

export default function CabsPage() {
  const waUrl = buildWhatsAppUrl(
    BUSINESS_INFO.cabWhatsapp,
    "Hello BTB Cabs (BIG TRAVEL BAZAR), I would like to book a cab in Patna."
  );

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Navbar />

      <main className="pt-[92px]">
        <section className="bg-[#101722] text-white">
          <div className="mx-auto max-w-[1280px] px-5 py-14 md:px-10 md:py-20">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[650px]">
                <BrandLogo variant="cabs" height={128} />
                <h1 className="mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  Reliable Cab Booking with{" "}
                  <span className="text-[#00B9F2]">BTB</span>{" "}
                  <span className="text-[#F5A000]">Cabs</span>
                </h1>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-white/80">
                  A unit of {BUSINESS_INFO.name}, Patna. Airport transfers, city
                  rides, wedding convoys, and outstation tours across Bihar and
                  India.
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3 text-[13.5px] font-bold text-[#101722] hover:bg-[#ffb21a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp BTB Cabs ({BUSINESS_INFO.cabPhone})</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <CabsPageClient />
      </main>

      <Footer />
    </div>
  );
}
