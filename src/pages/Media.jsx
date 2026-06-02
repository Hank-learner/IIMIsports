import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { videos, reels } from "../data";

function YouTube({ id, title }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 dark:bg-surface dark:ring-white/10">
      <div className="embed-16x9 w-full">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>

      <p className="px-4 py-3 text-sm font-semibold text-ink dark:text-slate-100">
        {title}
      </p>
    </div>
  );
}

function Reel({ url }) {
  // Instagram serves an embeddable iframe at <permalink>embed.
  const src = url.endsWith("/")
    ? `${url}embed`
    : `${url}/embed`;

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 dark:bg-surface dark:ring-white/10">
      <iframe
        className="h-[560px] w-full"
        src={src}
        title="Instagram reel"
        loading="lazy"
        scrolling="no"
        allowTransparency="true"
        frameBorder="0"
      />
    </div>
  );
}

export default function Media() {
  return (
    <>
      <PageHeader
        kicker="Watch & Relive"
        title="Media"
        subtitle="Match highlights on YouTube and the best moments from our Instagram — all in one place."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* YouTube */}
        <SectionTitle
          title="Video Highlights"
          accent="pink"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {videos.map((v) => (
            <YouTube
              key={v.id}
              id={v.id}
              title={v.title}
            />
          ))}
        </div>

        {/* Instagram */}
        <div className="mt-16">
          <SectionTitle
            title="From Instagram"
            accent="magenta"
          />

          <p className="mt-3 mb-6 text-sm text-gray-500 dark:text-slate-400">
            Reels load from Instagram. Replace the placeholder links in{" "}
            <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-white/10">
              src/content.json
            </code>{" "}
            with real reel URLs to display them.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reels.map((url) => (
              <Reel key={url} url={url} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
