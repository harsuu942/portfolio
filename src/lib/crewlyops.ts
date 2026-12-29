export const CREWLYOPS_URL = "https://crewlyops-team.netlify.app";

/** Adds UTM tags so CrewlyOps analytics can show traffic coming from this portfolio. */
export function crewlyopsLink(path = "/", content = "portfolio") {
  const url = new URL(path, CREWLYOPS_URL);
  url.searchParams.set("utm_source", "harsuu.vercel.app");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "portfolio");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

export const crewlyopsModules = [
  {
    icon: "✅",
    title: "Client Work & Compliance",
    desc: "Track GST, TDS, audit and other client jobs from assignment to sign-off. Monthly and quarterly work repeats by itself.",
  },
  {
    icon: "🕒",
    title: "Attendance & Leave",
    desc: "Web check-in with breaks, and leave requests shown next to the work they would delay.",
  },
  {
    icon: "🧾",
    title: "Indian Payroll",
    desc: "Payroll with PF, ESI, Professional Tax and TDS, plus payslips for every employee.",
  },
  {
    icon: "📊",
    title: "Time, Sprints & Reports",
    desc: "Client timers, sprint boards and daily reports by person, client or month, with Excel export.",
  },
];
