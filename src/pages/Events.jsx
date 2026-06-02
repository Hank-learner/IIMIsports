import PageHeader from "../components/PageHeader";
import EventCard from "../components/EventCard";
import StandingsTable from "../components/StandingsTable";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import { events } from "../data";

export default function Events() {
  return (
    <>
      <PageHeader
        kicker="Sporting Calendar"
        title="Events & Tournaments"
        subtitle="From the flagship Dronotsav to Section Wars, the Director's Cup and beyond – the year-round sporting calendar of IIM Indore."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <Reveal key={e.id} delay={(i % 3) * 80}>
              <EventCard event={e} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <Reveal>
            <SectionTitle
              title="Section Wars – Live Table"
              accent="magenta"
            />
            <StandingsTable />
          </Reveal>
        </div>
      </div>
    </>
  );
}