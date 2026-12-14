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
    icon: "🕒",
    title: "Attendance & Leave",
    desc: "Attendance punches, leave requests and approval rules for every team, in one place.",
  },
  {
    icon: "🧾",
    title: "Indian Statutory Payroll",
    desc: "Payroll with PF, ESI, Professional Tax and TDS handled, plus payslips for every employee.",
  },
  {
    icon: "🏃",
    title: "Agile Sprints & Kanban",
    desc: "Sprint boards, Kanban, time tracking and client billing reports for delivery teams.",
  },
  {
    icon: "🔒",
    title: "One Secure Workspace",
    desc: "A tenant-isolated workspace for HR, finance, engineering and operations, on web and mobile.",
  },
];
