import { ServiceDetail } from "./service-detail";
import { ServiceDetailFallback } from "./service-detail-fallback";
import { getServiceBySlug, serviceSlugs } from "@/lib/content";
import type { Metadata } from "next";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceSlugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service – Easync Compliances" };
  }
  return {
    title: `${service.title} – Easync Compliances`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}