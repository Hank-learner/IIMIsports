import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { leagues } from "../data";

export default function Leagues() {
  return (
    <>
      <PageHeader
        kicker="Intra-Campus Competition"
        title="Leagues"
        subtitle={leagues.description}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {leagues.champions.map((item, index) => (
            <Reveal
              key={item.id}
              delay={(index % 3) * 80}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 dark:bg-surface dark:ring-white/10"
            >
              <div className="bg-brand-gradient p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                  Trophy Card
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight">
                  {item.sport}
                </h2>
              </div>

              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-400 dark:text-slate-500">
                  League Champion
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-ink dark:text-white">
                  {item.winner}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
