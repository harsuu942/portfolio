import { cn } from "@/lib/cn";

export default function Section({
  id,
  title,
  eyebrow,
  description,
  className,
  children,
}: {
  id?: string;
  title?: string;
  eyebrow?: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl px-6 py-20 md:py-28", className)}>
      {(title || eyebrow) && (
        <div className="mb-10 md:mb-14">
          {eyebrow && (
            <div className="flex items-center gap-3 text-sm font-semibold text-brand-600 dark:text-brand-400">
              <span className="h-px w-8 bg-current" />
              {eyebrow}
            </div>
          )}
          {title && (
            <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white md:text-5xl font-syne">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400 leading-relaxed font-light md:text-lg">
              {description}
            </p>
          )}
          <div className="mt-6 h-px w-full bg-gradient-to-r from-blue-500/30 dark:from-blue-500/40 via-slate-200 dark:via-slate-800 to-transparent" />
        </div>
      )}
      {children}
    </section>
  );
}
