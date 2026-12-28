import type { Metadata } from "next";
import { FileCheck2, Info, MessageCircle, ShieldAlert } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceEnquiryForm } from "@/components/ServiceEnquiryForm";

export const metadata: Metadata = {
  title: `Passport Assistance — ${BUSINESS_INFO.name} | Patna`,
  description:
    "Passport application assistance, renewal guidance, and document checklists at BIG TRAVEL BAZAR, Ramnagar Road, Near NIFT, Patna.",
};

export default function PassportPage() {
  const waUrl = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I need Passport Assistance."
  );

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Navbar />

      <main className="pt-[92px]">
        <section className="bg-[#101722] text-white">
          <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-22">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#087FE5]/25 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#00B9F2]">
              <FileCheck2 className="h-3.5 w-3.5" />
              Application, Renewal &amp; Document Guidance
            </span>
            <h1 className="mt-4 text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Passport Assistance in Patna
            </h1>
            <p className="mt-4 max-w-[600px] text-[15.5px] leading-[1.65] text-white/80">
              Get practical guidance with passport application preparation,
              renewals, and required document checklists from our Patna office.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3 text-[13.5px] font-bold text-[#101722] hover:bg-[#ffb21a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Assistance Desk</span>
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-10 md:py-16">
          {/* Disclaimer Banner */}
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-[#F5A000]/45 bg-[#F5A000]/10 p-5 text-[13.5px] leading-[1.6] text-[#101722]">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-[#101722]" />
            <p>
              <strong>Important Notice:</strong> {BUSINESS_INFO.name} is a
              private travel agency providing application guidance and
              documentation assistance only. We are{" "}
              <strong>not affiliated with any government agency</strong> and{" "}
              <strong>do not guarantee passport approval</strong>. All approvals,
              verifications, and issuance timelines are decided solely by the
              official government passport authorities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              {[
                {
                  title: "Passport Application Assistance",
                  desc: "Step-by-step guidance for filling fresh passport applications accurately and preparing appointment prerequisites.",
                },
                {
                  title: "Renewal Assistance",
                  desc: "Support for expiring, expired, or full-booklet passport renewals and re-issue requests.",
                },
                {
                  title: "Document Guidance",
                  desc: "Checklist review for address proof, identity proof, birth/education certificates, and supporting paperwork.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-6"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#087FE5]/12 text-[#087FE5]">
                      <Info className="h-4 w-4" />
                    </span>
                    <h2 className="text-[17px] font-bold text-[#101722]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#526071]">
                    {item.desc}
                  </p>
                </div>
              ))}

              <div className="rounded-2xl bg-[#101722] p-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00B9F2]">
                  Visit Our Office
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/80">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#101722]">
                Passport Assistance Enquiry Form
              </h2>
              <p className="mt-1.5 mb-6 text-[14px] text-[#526071]">
                Directly forwarded to WhatsApp{" "}
                <strong className="text-[#087FE5] tabular-nums">
                  {BUSINESS_INFO.flightTourPhone}
                </strong>
                .
              </p>
              <ServiceEnquiryForm service="passport-assistance" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
