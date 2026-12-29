import { ogSize, renderOgCard } from "@/lib/og";

export const alt = "CrewlyOps by Harsh Shah – Client Work, HR & Payroll SaaS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "My Product",
    title: "CrewlyOps",
    subtitle: "Client work, GST and TDS tracking, attendance and Indian payroll in one workspace.",
    footer: "Built by Harsh Shah · 14-day free trial",
  });
}
