import { ServicePage } from "@/components/v2/ServicePage";
import { getServiceBySlug } from "@/lib/content";
import { notFound } from "next/navigation";

export async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  return <ServicePage service={service} />;
}