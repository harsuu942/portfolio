import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import { ArrowRight, Sparkles } from "@/components/ui/icons";
import { CREWLYOPS_URL, crewlyopsLink, crewlyopsModules } from "@/lib/crewlyops";

const PAGE_URL = "https://harsuu.vercel.app/crewlyops";
const TITLE = "CrewlyOps – Client Work, HR & Payroll Software for India";
const DESCRIPTION =
  "CrewlyOps, built by Harsh Shah, helps Indian CA firms and service teams track client work, GST and TDS jobs, attendance, leave and payroll. 14-day free trial.";

export const metadata: Metadata = {
  title: TITLE,
  keywords: [
    "CrewlyOps",
    "practice management software for CA firms",
    "GST and TDS work tracking software",
    "HRMS software India",
    "payroll software India",
    "PF ESI payroll software",
    "attendance and leave management",
    "HR and payroll for small business India",
    "agile sprint management tool",
    "Harsh Shah",
  ],
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Harsh Shah – Lead Solutions Architect",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${CREWLYOPS_URL}/#app`,
      name: "CrewlyOps",
      url: CREWLYOPS_URL,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Practice Management, HRMS & Payroll",
      operatingSystem: "Web, Android, iOS",
      description:
        "Client work, GST, TDS and audit job tracking with sign-off, attendance, leave, time tracking and Indian payroll in one workspace.",
      offers: [
        {
          "@type": "Offer",
          name: "Starter (after 14-day free trial)",
          price: "400",
          priceCurrency: "INR",
          description: "Per month, up to 25 employees.",
        },
        {
          "@type": "Offer",
          name: "Growth / Pro",
          price: "750",
          priceCurrency: "INR",
          description: "Per month, up to 50 employees.",
        },
      ],
      creator: { "@id": "https://harsuu.vercel.app/#person" },
      publisher: { "@id": `${CREWLYOPS_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Harsh Shah", item: "https://harsuu.vercel.app" },
        { "@type": "ListItem", position: 2, name: "CrewlyOps", item: PAGE_URL },
      ],
    },
  ],
};

const story = [
  {
    title: "The problem",
    body: "Service businesses often track client work in spreadsheets, attendance in another app and payroll somewhere else. Deadlines for GST, TDS and audit work slip, it is unclear who signed off what, and nobody has one view of people, clients and pay.",
  },
  {
    title: "What CrewlyOps does",
    body: "Every client job sits on one board until it is signed off, and monthly or quarterly work is created automatically. The same workspace handles attendance, leave, client time and payroll, with daily reports by person, client or month. CrewlyOps tracks GST and TDS work; your team still files the returns on the government portals.",
  },
  {
    title: "Who it is for",
    body: "CA and accounting firms, agencies, and other small and mid-sized Indian service companies that do recurring work for many clients. Employees see their own tasks, attendance and leave, while partners and managers see the whole firm.",
  },
];

export default function CrewlyOpsPage() {
  return (
    <main className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0c0c0d] dark:text-slate-100 overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 pt-8">
        <Link href="/" className="font-syne text-base font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
          ← Harsh Shah
        </Link>
        <Link href="/#book" className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">
          Book a Call
        </Link>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-14 md:py-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/80 dark:bg-indigo-950/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          Product · Founder Story
        </div>
        <h1 className="mt-4 font-syne text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl leading-[1.1]">
          CrewlyOps: the Client Work, HR &amp; Payroll Platform I Built
        </h1>
        <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg font-light">
          I&rsquo;m Harsh Shah, a solutions architect with 8+ years building mobile, AI and SaaS products for clients.
          CrewlyOps is my own product: one workspace for client work, compliance deadlines, attendance, leave and payroll.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={crewlyopsLink("/signup", "case_study_trial")}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-2 rounded-full bg-slate-900 hover:bg-brand-600 dark:bg-white dark:text-slate-900 dark:hover:bg-brand-400 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
          >
            <Sparkles className="h-4 w-4" />
            <span>Start 14-Day Free Trial</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={crewlyopsLink("/", "case_study_visit")}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 transition hover:border-indigo-500/50"
          >
            Visit CrewlyOps
          </a>
        </div>

        {story.map((s) => (
          <section key={s.title} className="mt-12">
            <h2 className="font-syne text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">{s.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 md:text-base font-light">{s.body}</p>
          </section>
        ))}

        <section className="mt-12">
          <h2 className="font-syne text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">Four modules, one workspace</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {crewlyopsModules.map((m) => (
              <li key={m.title} className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 shadow-sm">
                <h3 className="font-syne text-base font-bold text-slate-900 dark:text-white">
                  <span className="mr-2">{m.icon}</span>
                  {m.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-light">{m.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-syne text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">Pricing</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300 md:text-base font-light">
            <li><b className="font-semibold text-slate-900 dark:text-white">Free trial:</b> 14 days, then ₹400/month for up to 25 employees.</li>
            <li><b className="font-semibold text-slate-900 dark:text-white">Growth / Pro:</b> ₹750/month (₹7,200/year) for up to 50 employees.</li>
            <li><b className="font-semibold text-slate-900 dark:text-white">Enterprise:</b> custom pricing with a tailored SLA.</li>
          </ul>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            See current plans on the <a className="underline hover:text-indigo-600" href={crewlyopsLink("/pricing", "case_study_pricing")} target="_blank" rel="noopener">CrewlyOps pricing page</a>.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-blue-200/80 dark:border-slate-800 bg-gradient-to-r from-blue-50/80 via-white to-indigo-50/60 dark:from-slate-900/90 dark:to-slate-950 p-8 text-center">
          <h2 className="font-syne text-2xl font-bold text-slate-900 dark:text-white">Want a product like this built for you?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 font-light">
            I design and ship SaaS platforms, mobile apps and AI systems end to end. Book a free 30-minute call to talk through your idea.
          </p>
          <Link href="/#book" className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 hover:bg-brand-600 dark:bg-white dark:text-slate-900 dark:hover:bg-brand-400 px-6 py-3 text-sm font-bold text-white">
            Book Free 30-Min Call <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </article>

      <Footer />
    </main>
  );
}
