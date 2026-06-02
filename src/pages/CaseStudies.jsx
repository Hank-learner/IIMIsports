import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { caseStudies, imageFallback, imageOf } from "../data";

const tagColor = {
  Analytics: "text-brand",
  Strategy: "text-magenta",
  Marketing: "text-pink",
  Turnaround: "text-teal",
  Economics: "text-yellow-700",
  Governance: "text-brand",
};

export default function CaseStudies() {
  return (
    <>
      <PageHeader
        kicker="Sport & Management"
        title="Case Studies & Reads"
        subtitle="Where the b-school meets the playing field – curated sports-business cases and articles connecting management theory with the world of sport."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c, i) => {
            const linkProps = c.href
              ? {
                  as: "a",
                  href: c.href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {
                  as: "article",
                };

            return (
              <Reveal
                key={c.id}
                delay={(i % 3) * 80}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-lg dark:bg-surface dark:ring-white/10"
                {...linkProps}
              >
                <div className="relative">
                  <img
                    src={imageOf(c, 480, 260)}
                    onError={imageFallback(c, 480, 260)}
                    alt=""
                    width={480}
                    height={260}
                    loading="lazy"
                    className="aspect-[12/7] w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span
                    className={`absolute left-3 top-3 rounded bg-white/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${tagColor[c.tag]}`}
                  >
                    {c.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-extrabold uppercase leading-snug tracking-tight text-ink transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-gold">
                    {c.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-slate-500">
                    {c.source}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
                    {c.blurb}
                  </p>

                  <span className="mt-auto pt-3 text-sm font-bold text-brand-600 dark:text-gold">
                    {c.href ? "Read more ↗" : "Link coming soon"}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </>
  );
}
