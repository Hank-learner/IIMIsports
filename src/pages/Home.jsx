import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Carousel from "../components/Carousel";
import MatchDay from "../components/MatchDay";
import Sidebar from "../components/Sidebar";
import NewsGrid from "../components/NewsGrid";
import StandingsTable from "../components/StandingsTable";
import EventCard from "../components/EventCard";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import { events, institute } from "../data";

export default function Home() {
  return (
    <div className="bg-gray-50 dark:bg-night">

      {/* Full-bleed animated hero */}
      <Hero />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8">

          <Sidebar />

          <main className="min-w-0 flex-1 space-y-16 py-6 pb-16">

            {/* Featured carousel */}
            <Reveal>
              <Carousel />
            </Reveal>

            {/* Match Day — directly below Featured, as requested. */}
            <Reveal as="section">
              <MatchDay />
            </Reveal>

            {/* News */}
            <Reveal as="section">
              <SectionTitle
                title="Latest News"
                accent="magenta"
              />
              <NewsGrid />
            </Reveal>

            {/* Section Wars table */}
            <Reveal as="section">
              <SectionTitle
                title="Section Wars Table"
                accent="brand"
                to="/events"
                linkText="All events"
              />
              <StandingsTable />
            </Reveal>

            {/* Events preview */}
            <section>
              <Reveal>
                <SectionTitle
                  title="Signature Events"
                  accent="teal"
                  to="/events"
                  linkText="All events"
                />
              </Reveal>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {events.slice(0, 6).map((e, i) => (
                  <Reveal
                    key={e.id}
                    delay={(i % 3) * 80}
                  >
                    <EventCard event={e} />
                  </Reveal>
                ))}
              </div>
            </section>

            {/* CTA */}
            <Reveal
              as="section"
              className="relative overflow-hidden rounded-2xl bg-brand-gradient p-8 text-center text-white sm:p-12"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/20 blur-3xl animate-float-slow" />

              <h2 className="relative text-2xl font-extrabold uppercase sm:text-3xl">
                Be part of the{" "}
                <span className="text-gradient">
                  action
                </span>
              </h2>

              <p className="relative mx-auto mt-3 max-w-xl text-sm text-white/75 sm:text-base">
                From Dronotsav to the Inter-IIM contingent — explore everything
                the sporting community of {institute.name} has to offer.
              </p>

              <div className="relative mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/events"
                  className="rounded-lg bg-gold px-6 py-3 font-bold text-brand transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  Explore Events
                </Link>

                <Link
                  to="/gallery"
                  className="rounded-lg border border-white/30 px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  View Gallery
                </Link>
              </div>
            </Reveal>

          </main>
        </div>
      </div>
    </div>
  );
}