import { ogSize, renderOgCard } from "@/lib/og";

export const alt = "Harsh Shah – Lead Mobile, AI, Web & eCommerce Architect and Founder of CrewlyOps";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "Founder of CrewlyOps",
    title: "Harsh Shah",
    subtitle: "Lead Mobile, AI, Web & eCommerce Architect. 8+ years shipping Flutter apps, Agentic AI and SaaS platforms.",
    footer: "harsuu.vercel.app",
  });
}
