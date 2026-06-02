import { fixtures } from "../data";
import Crest from "./Crest";
import SectionTitle from "./SectionTitle";

function StatusBadge({ fx }) {
  if (fx.status === "live") {
    return (
      <span className="flex items-center gap-1 text-xs font-bold text-pink">
        <span className="h-2 w-2 animate-pulse rounded-full bg-pink" />
        LIVE {fx.minute}
      </span>
    );
  }

  if (fx.status === "ft") {
    return <span className="text-xs font-bold text-gray-400">FULL TIME</span>;
  }

  return (
    <span className="text-xs font-semibold text-brand-600 dark:text-gold">
      {fx.time}
    </span>
  );
}

function Row({ abbr, score, played }) {
  return (
    <div className="flex items-center gap-2">
      <Crest
        abbr={abbr.replace(/\s/g, "").slice(0, 3).toUpperCase()}
        size={26}
      />

      <span className="text-sm font-semibold text-ink dark:text-slate-200">
        {abbr}
      </span>

      {played && (
        <span className="ml-auto font-display text-lg font-bold text-ink dark:text-white">
          {score}
        </span>
      )}
    </div>
  );
}

function FixtureCard({ fx }) {
  const played = fx.status === "live" || fx.status === "ft";
  const live = fx.status === "live";

  return (
    <div
      className={`flex w-48 shrink-0 flex-col gap-3 rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-surface ${
        live
          ? "ring-2 ring-pink/60"
          : "ring-1 ring-gray-200 dark:ring-white/10"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="rounded bg-brand/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand dark:bg-white/10 dark:text-gold">
          {fx.sport}
        </span>

        <StatusBadge fx={fx} />
      </div>

      <Row
        abbr={fx.home}
        score={fx.home_score}
        played={played}
      />

      <Row
        abbr={fx.away}
        score={fx.away_score}
        played={played}
      />
    </div>
  );
}

// "Match Day" strip — placed below the Featured carousel on the home page.
export default function MatchDay() {
  return (
    <section>
      <SectionTitle title="Match Day" accent="pink" />

      <div className="scrollbar-thin snap-x-strip -mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
        {fixtures.map((fx) => (
          <FixtureCard key={fx.id} fx={fx} />
        ))}
      </div>
    </section>
  );
}