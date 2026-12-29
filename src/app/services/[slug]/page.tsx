import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import { allProjects } from "@/components/sections/Projects";
import { ArrowRight, Phone } from "@/components/ui/icons";
import { getService, servicePages, servicePath } from "@/lib/services";

const SITE_URL = "https://harsuu.vercel.app";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  const url = `${SITE_URL}${servicePath(service.slug)}`;
  return {
    title: service.title,
    description: service.description,
    keywords: null,
    alternates: { canonical: url },
    openGraph: {
      title: service.title,
      description: service.description,
      url,
      siteName: "Harsh Shah – Lead Solutions Architect",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
    },
  };
}

const h2 = "font-syne text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl";
const bodyText = "text-base leading-relaxed text-slate-600 dark:text-slate-300";
const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-900 dark:hover:bg-brand-400";

export default async function ServiceDetailPage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const url = `${SITE_URL}${servicePath(service.slug)}`;
  const projects = service.projectIds.flatMap((id) => allProjects.filter((p) => p.id === id));
  const otherServices = servicePages.filter((s) => s.slug !== service.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        url,
        areaServed: "Worldwide",
        provider: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Harsh Shah", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: service.name, item: url },
        ],
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0c0c0d] dark:text-slate-100 overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 pt-8">
        <Link href="/" className="font-syne text-base font-bold text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400">
          ← Harsh Shah
        </Link>
        <Link href="/#book" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400">
          Book a call
        </Link>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-14 md:py-20">
        <h1 className="font-syne text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-6xl leading-[1.05]">
          {service.h1}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{service.intro}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/#book" className={primaryButton}>
            Book a free 30-min call <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://wa.me/919313838165"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:border-slate-900 dark:hover:border-white"
          >
            <Phone className="h-4 w-4 text-emerald-600" /> WhatsApp
          </a>
        </div>

        <section className="mt-16">
          <h2 className={h2}>{service.buildHeading}</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {service.build.map((b) => (
              <div key={b.title} className="border-t border-slate-200 dark:border-slate-800 pt-4">
                <dt className="font-syne text-lg font-semibold text-slate-900 dark:text-white">{b.title}</dt>
                <dd className={`mt-1.5 ${bodyText}`}>{b.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16">
          <h2 className={h2}>Related work</h2>
          <ul className="mt-6 space-y-4">
            {projects.map((p) => (
              <li key={p.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6">
                <h3 className="font-syne text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                {p.metrics && <p className="mt-1 text-sm font-semibold text-brand-600 dark:text-brand-400">{p.metrics}</p>}
                <p className={`mt-2 ${bodyText}`}>{p.desc}</p>
                {p.link && (
                  <Link
                    href={p.link.href}
                    {...(p.link.external ? { target: "_blank", rel: "noopener" } : {})}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    {p.link.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className={h2}>{service.guide.heading}</h2>
          <div className="mt-4 max-w-2xl space-y-4">
            {service.guide.paragraphs.map((p) => (
              <p key={p} className={bodyText}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className={h2}>Tools I use</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {service.stack.map((t) => (
              <li key={t} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-sm text-slate-700 dark:text-slate-300">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className={h2}>Common questions</h2>
          <dl className="mt-6">
            {service.faqs.map((f) => (
              <div key={f.q} className="border-t border-slate-200 dark:border-slate-800 py-5">
                <dt className="font-semibold text-slate-900 dark:text-white">{f.q}</dt>
                <dd className={`mt-1.5 max-w-2xl ${bodyText}`}>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 rounded-2xl border border-brand-200 dark:border-slate-800 bg-brand-50 dark:bg-slate-900 p-8 md:p-10">
          <h2 className={h2}>Tell me what you want to build</h2>
          <p className={`mt-2 max-w-xl ${bodyText}`}>
            Book a free 30-minute call. We&rsquo;ll talk through your idea, the right approach and what a first sprint would cover.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/#book" className={primaryButton}>
              Book a free 30-min call <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/#contact" className="text-sm font-semibold text-slate-800 dark:text-slate-100 underline underline-offset-4 hover:text-brand-600 dark:hover:text-brand-400">
              Or send a message
            </Link>
          </div>
        </section>

        <nav aria-label="Other services" className="mt-12">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Other services</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {otherServices.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(s.slug)} className="font-medium text-brand-600 dark:text-brand-400 hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>

      <Footer />
    </main>
  );
}
