import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Building2,
  CarFront,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  MessageCircle,
  XCircle,
} from "lucide-react";
import { getPackageBySlug, TOUR_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceEnquiryForm } from "@/components/ServiceEnquiryForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TOUR_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return { title: `Package Not Found — ${BUSINESS_INFO.name}` };
  return {
    title: `${pkg.title} — ${BUSINESS_INFO.name}`,
    description: pkg.shortDescription,
  };
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const waUrl = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    `Hello BIG TRAVEL BAZAR, I would like to enquire about the ${pkg.title} (${pkg.category}). Please share the complete day-wise itinerary, hotel options, inclusions, and pricing.`
  );

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Navbar />

      <main className="pt-[76px]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#101722] text-white">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-14 md:px-10 md:py-20">
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/80 hover:text-[#00B9F2]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Tour Packages</span>
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#087FE5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em]">
                {pkg.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-medium">
                <Clock className="h-3.5 w-3.5 text-[#F5A000]" />
                {pkg.duration}
              </span>
            </div>

            <h1 className="mt-4 text-[clamp(2.2rem,4.2vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              {pkg.title}
            </h1>
            <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.65] text-white/85">
              {pkg.shortDescription}
            </p>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3 text-[13.5px] font-bold text-[#101722] hover:bg-[#ffb21a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp ({BUSINESS_INFO.flightTourPhone})</span>
            </a>
          </div>
        </section>

        {/* Details + Enquiry Form */}
        <section className="mx-auto max-w-[1280px] px-5 py-12 md:px-10 md:py-16">
          {/* Placeholder transparency notice */}
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#087FE5]/30 bg-[#087FE5]/5 p-4 text-[13.5px] text-[#101722]">
            <Info className="h-5 w-5 shrink-0 mt-0.5 text-[#087FE5]" />
            <p>
              <strong>Note:</strong> Package prices, final day-wise schedules,
              hotel names, and inclusions are shared as placeholders below until
              your actual package details are confirmed on enquiry.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-6">
              {/* Day-wise Itinerary */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#101722]">
                  <FileText className="h-5 w-5 text-[#087FE5]" />
                  <span>Complete Itinerary (Day-wise Placeholder)</span>
                </h2>
                <ul className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#526071]">
                  {pkg.itineraryPlaceholder.map((line) => (
                    <li
                      key={line}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FA] px-4 py-3"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hotel & Transport */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#101722]">
                    <Building2 className="h-4.5 w-4.5 text-[#087FE5]" />
                    <span>Hotel Information</span>
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#526071]">
                    {pkg.hotelInfo}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#101722]">
                    <CarFront className="h-4.5 w-4.5 text-[#F5A000]" />
                    <span>Transportation Details</span>
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#526071]">
                    {pkg.transportInfo}
                  </p>
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h3 className="text-[17px] font-bold text-[#101722]">
                    Package Inclusions
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#526071]">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#087FE5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h3 className="text-[17px] font-bold text-[#101722]">
                    Package Exclusions
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#526071]">
                    {pkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#F5A000]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Terms */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="text-[17px] font-bold text-[#101722]">
                  Terms &amp; Conditions
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[13.5px] text-[#526071]">
                  {pkg.terms.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sticky Enquiry Form */}
            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-[96px]">
                <h2 className="text-[20px] font-bold text-[#101722]">
                  Enquire About {pkg.destination}
                </h2>
                <p className="mt-1 mb-4 text-[13.5px] text-[#526071]">
                  Submitted directly to WhatsApp{" "}
                  <strong className="text-[#087FE5] tabular-nums">
                    {BUSINESS_INFO.flightTourPhone}
                  </strong>
                  .
                </p>
                <ServiceEnquiryForm
                  service="tour-packages"
                  defaultDestination={pkg.destination}
                  packageName={pkg.title}
                />
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
