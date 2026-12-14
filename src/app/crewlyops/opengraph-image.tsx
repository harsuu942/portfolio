import { ogSize, renderOgCard } from "@/lib/og";

export const alt = "CrewlyOps by Harsh Shah – HRMS, Indian Payroll & Agile Sprints SaaS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "My Product",
    title: "CrewlyOps",
    subtitle: "HRMS, Indian statutory payroll (PF, ESI, PT, TDS) and agile sprints in one workspace.",
    footer: "Built by Harsh Shah · 14-day free trial",
  });
}
