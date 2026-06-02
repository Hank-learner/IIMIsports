import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import { achievements, medalTally } from "../data";

const medalStyle = {
  Gold:
    "bg-gold/15 text-yellow-700 ring-gold/30 dark:text-gold",
  Silver:
    "bg-gray-100 text-gray-600 ring-gray-300 dark:bg-white/10 dark:text-slate-200 dark:ring-white/15",
  Bronze:
    "bg-magenta/10 text-magenta ring-magenta/30 dark:text-pink",
};

const tallyColor = {
  gold: "bg-gold text-brand",
  brand: "bg-brand text-white",
  magenta: "bg-magenta text-white",
};

export default function Achievements() {
  return (
    <>
      <PageHeader
        kicker="Roll of Honour"
        title="Achievements"
        subtitle="A snapshot of the IIM Indore contingent's podium finishes across the Inter-IIM Sports Meet and inter-B-school tournaments."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Medal tally */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-3 sm:gap-5">
          {medalTally.map((m, i) => (
            <Reveal
              key={m.label}
              delay={i * 90}
              className={`rounded-2xl ${tallyColor[m.color]} p-6 text-center shadow-sm`}
            >
              <div className="font-display text-4xl font-extrabold sm:text-5xl">
                {m.count}
              </div>

              <div className="mt-1 text-sm font-bold uppercase tracking-wide opacity-80">
                {m.label}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Results table */}
        <div className="mt-14">
          <SectionTitle
            title="Recent Results"
            accent="gold"
          />

          <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 dark:bg-surface dark:ring-white/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="bg-brand text-left text-xs uppercase tracking-wide text-white/80">
                    <th className="px-5 py-3 font-semibold">Year</th>
                    <th className="px-5 py-3 font-semibold">Tournament</th>
                    <th className="px-5 py-3 font-semibold">Sport</th>
                    <th className="px-5 py-3 font-semibold">Result</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                  {achievements.map((a) => (
                    <tr
                      key={a.id}
                      className="transition hover:bg-gray-50 dark:hover:bg-white/5"
                    >
                      <td className="px-5 py-3 font-semibold text-gray-500 dark:text-slate-400">
                        {a.year}
                      </td>

                      <td className="px-5 py-3 font-semibold text-ink dark:text-slate-100">
                        {a.tournament}
                      </td>

                      <td className="px-5 py-3 text-gray-600 dark:text-slate-300">
                        {a.sport}
                      </td>

                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${medalStyle[a.result]}`}
                        >
                          <Icon
                            name="medal"
                            className="h-3.5 w-3.5"
                          />
                          {a.result}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}