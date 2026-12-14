import Image from "next/image";
import { ArrowRight, Phone } from "@/components/ui/icons";

const stats = [
  { value: "8+ yrs", label: "Leading engineering teams" },
  { value: "15+", label: "Products shipped to production" },
  { value: "15k+", label: "Users on Gymfans (iOS & Android)" },
  { value: "80%", label: "Inference cost cut with vLLM" },
];

const focus = ["Agentic AI & MCP", "Flutter & Android apps", "SaaS web platforms", "Shopify Plus & D2C"];

export default function Hero() {
  return (
    <section id="top" className="relative border-b border-slate-200 dark:border-slate-800 pt-28 md:pt-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              <a href="#crewlyops" className="font-medium text-brand-600 dark:text-brand-400 hover:underline underline-offset-4">
                Founder of CrewlyOps →
              </a>
            </div>

            <h1 className="mt-6 font-syne text-[2.6rem] font-bold leading-[1.02] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
              Harsh Shah builds AI, mobile &amp; SaaS products{" "}
              <span className="text-brand-600 dark:text-brand-400">that ship.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Lead solutions architect with 8+ years of experience. I design and deliver agentic AI systems, Flutter
              mobile apps, SaaS platforms and Shopify storefronts for teams in the US, UK, Europe and India, in 2–4 week sprints, and you keep 100% of the IP.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
              {focus.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#book"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-900 dark:hover:bg-brand-400"
              >
                Book a free 30-min call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://wa.me/919313838165"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:border-slate-900 dark:hover:border-white"
              >
                <Phone className="h-4 w-4 text-emerald-600" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-900">
              <Image
                src="/harsh_profile.jpg"
                alt="Harsh Shah – Lead Mobile, AI, Web & eCommerce Solutions Architect, Founder of CrewlyOps"
                fill
                priority
                sizes="(min-width: 1024px) 320px, 80vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 text-white">
                <div className="font-syne text-base font-semibold">Harsh Shah</div>
                <div className="text-xs text-white/80">Lead Solutions Architect · Remote, worldwide</div>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 border-t border-slate-200 dark:border-slate-800 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 ${i % 2 ? "pl-6" : "pr-6"} md:px-6 md:first:pl-0 ${i > 0 ? "md:border-l md:border-slate-200 md:dark:border-slate-800" : ""} ${i % 2 ? "border-l border-slate-200 dark:border-slate-800" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-syne text-4xl font-bold tracking-tight text-slate-900 dark:text-white">{s.value}</dd>
              <dd className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
