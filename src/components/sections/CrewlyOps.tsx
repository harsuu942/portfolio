import Link from "next/link";
import { ArrowRight, Sparkles } from "@/components/ui/icons";
import { crewlyopsLink, crewlyopsModules } from "@/lib/crewlyops";

export default function CrewlyOps() {
  return (
    <section id="crewlyops" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[32px] border border-brand-200 dark:border-slate-800 bg-brand-50 dark:bg-slate-900 p-8 md:p-12">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-sm font-semibold text-brand-600 dark:text-brand-400">
              <span className="h-px w-8 bg-current" />
              My Product · Founder
            </div>

            <h2 className="mt-3 font-syne text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
              CrewlyOps: Client Work, HR &amp; Payroll in One Workspace
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 md:text-base font-light">
              I founded and built <b className="font-semibold text-slate-900 dark:text-white">CrewlyOps</b>, a SaaS platform for
              Indian service businesses, from CA and accounting firms to agencies and tech teams. It shows who is doing what for
              each client, what is signed off, who is on leave and what payroll is due, without juggling separate tools.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 text-emerald-700 dark:text-emerald-300">
                14-day free trial
              </span>
              <span className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3 py-1.5 text-slate-700 dark:text-slate-200">
                From ₹400/month
              </span>
              <span className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3 py-1.5 text-slate-700 dark:text-slate-200">
                Web &amp; Mobile
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={crewlyopsLink("/signup", "home_section_trial")}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-900 hover:bg-brand-600 dark:bg-white dark:text-slate-900 dark:hover:bg-brand-400 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                <Sparkles className="h-4 w-4" />
                <span>Start Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/crewlyops"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                How I Built CrewlyOps
              </Link>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {crewlyopsModules.map((m) => (
              <li
                key={m.title}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-lg">
                  {m.icon}
                </span>
                <h3 className="mt-3 font-syne text-base font-bold text-slate-900 dark:text-white">{m.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 font-light">{m.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
