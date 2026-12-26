import PageHeader from "../components/PageHeader";
import StandingsTable from "../components/StandingsTable";
import Reveal from "../components/Reveal";
import { sectionWars, standings } from "../data";

export default function SectionWars() {
  return (
    <>
      <PageHeader
        kicker={sectionWars.season}
        title={sectionWars.title}
        subtitle={sectionWars.description}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal as="section" className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-gold p-6 text-brand shadow-sm">
            <div className="font-display text-4xl font-extrabold">
              {standings.length}
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wide opacity-80">
              Sections tracked
            </p>
          </div>

          <div className="rounded-2xl bg-brand p-6 text-white shadow-sm">
            <div className="font-display text-4xl font-extrabold">
              {standings[0]?.pts || 0}
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wide text-white/75">
              Current top points
            </p>
          </div>

          <div className="rounded-2xl bg-magenta p-6 text-white shadow-sm">
            <div className="font-display text-4xl font-extrabold">
              Placeholder
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wide text-white/75">
              Verified upload pending
            </p>
          </div>
        </Reveal>

        <div className="mt-12">
          <StandingsTable />
        </div>
      </div>
    </>
  );
}
