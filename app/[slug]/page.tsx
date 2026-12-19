import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { EXTRA_SERVICES, getExtraService } from "@/lib/extraServices";
import { ExtraServicePage } from "@/components/sections/ExtraServicePage";

// Samo slug-ovi iz EXTRA_SERVICES postoje; sve ostalo je 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return EXTRA_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getExtraService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.description,
    url: `/${service.slug}`,
  });
}

export default async function ExtraServiceRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getExtraService(slug);
  if (!service) notFound();
  return <ExtraServicePage service={service} />;
}
