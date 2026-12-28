import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS_INFO, getCarBySlug, RENTAL_CARS } from "@/data/cars";
import { CarDetailClient } from "@/components/CarDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return RENTAL_CARS.map((car) => ({ slug: car.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) return { title: `Vehicle Not Found — ${BUSINESS_INFO.name}` };

  return {
    title: `${car.name} Booking in Patna — ${BUSINESS_INFO.name}`,
    description: `${car.description} Book on WhatsApp: ${BUSINESS_INFO.cabPhone}.`,
  };
}

export default async function CarDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) {
    notFound();
  }

  const relatedCars = RENTAL_CARS.filter((c) => c.id !== car.id)
    .sort((a, b) => {
      const aMatch = a.category === car.category ? -1 : 0;
      const bMatch = b.category === car.category ? -1 : 0;
      return aMatch - bMatch;
    })
    .slice(0, 3);

  return <CarDetailClient car={car} relatedCars={relatedCars} />;
}
