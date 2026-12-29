import { ogSize, renderOgCard } from "@/lib/og";
import { getService, servicePages } from "@/lib/services";

export const alt = "Services by Harsh Shah, solutions architect";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  return renderOgCard({
    eyebrow: "Services",
    title: service?.name ?? "Services",
    subtitle: service?.ogSubtitle ?? "",
    footer: "Harsh Shah · Book a free 30-min call",
  });
}
