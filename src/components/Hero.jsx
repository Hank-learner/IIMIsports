import { Link } from "react-router-dom";
import { institute, homeStats, fixtures } from "../data";
import Icon from "./Icon";

// Is anything live right now? Used for the pulsing "LIVE" pill.
const liveCount = fixtures.filter((f) => f.status === "live").length;

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-gradient text-white">
      {/* Animated ambient blobs (decorative; paused under reduced-motion) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/25 blur-3xl animate-float-slow" />

        <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-pink/25 blur-3xl animate-float-slow [animation-delay:-3s]" />

        <div className="absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-teal/20 blur-3xl animate-float-slow [animation-delay:-6s]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold ring-1 ring-white/15">
              <Icon name="calendar" className="h-3.5 w-3.5" />
              Est. {institute.founded} • Prabandh Shikhar
            </span>

            {liveCount > 0 && (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-pink/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink ring-1 ring-pink/40"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-pink" />
                {liveCount} Live now
              </Link>
            )}
          </div>

          <h1 className="mt-5 text-4xl font-extrabold uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
            The Sporting Spirit of{" "}
            <span className="text-gradient">{institute.name}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
            Events, fixtures, achievements, media and facilities — one home for
            everything the contingent does on and off the pitch.
            <span className="italic text-gold">
              {" "}
              "{institute.motto}"
            </span>
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/events"
              className="group inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 font-bold text-brand shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Explore Events

              <Icon
                name="arrowRight"
                className="h-4 w-4 transition group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <Icon name="camera" className="h-4 w-4" />
              View Gallery
            </Link>
          </div>
        </div>

        {/* Stat band — auto-fits any number of stats from content.json */}
        <dl className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))] sm:gap-4">
          {homeStats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15 backdrop-blur-sm transition hover:bg-white/15"
            >
              <dt className="sr-only">{s.label}</dt>

              <dd className="font-display text-4xl font-extrabold leading-none text-gold sm:text-5xl">
                {s.value}
              </dd>

              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-white/70">
                {s.label}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}