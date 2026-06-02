import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import { facilities, imageFallback, imageOf, institute } from "../data";

export default function Facilities() {
  const hasCustomEmbed =
    institute.mapEmbedUrl && !/example/i.test(institute.mapEmbedUrl);
  const mapSrc =
    hasCustomEmbed
      ? institute.mapEmbedUrl
      :
    `https://www.google.com/maps?q=${encodeURIComponent(
      institute.mapsQuery,
    )}&output=embed`;

  return (
    <>
      <PageHeader
        kicker="On Campus"
        title="Sports Facilities"
        subtitle={`World-class sporting infrastructure on the hilltop campus — ${institute.address}.`}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Facility cards */}
        <SectionTitle
          title="What's on Campus"
          accent="teal"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f, i) => (
            <Reveal
              key={f.id}
              as="article"
              delay={(i % 4) * 70}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-lg dark:bg-surface dark:ring-white/10"
            >
              <div className="relative">
                <img
                  src={imageOf(f, 360, 220)}
                  onError={imageFallback(f, 360, 220)}
                  alt={f.name}
                  width={360}
                  height={220}
                  loading="lazy"
                  className="aspect-[18/11] w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-lg bg-white/90 text-lg shadow">
                  {f.icon}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ink dark:text-white">
                  {f.name}
                </h3>

                <p className="mt-1 text-sm text-gray-600 dark:text-slate-300">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Map */}
        <div className="mt-16">
          <SectionTitle
            title="Find Us"
            accent="brand"
          />

          <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-200 dark:ring-white/10">
            <iframe
              title="IIM Indore campus location"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[300px] w-full sm:h-[420px]"
              allowFullScreen
            />
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-sm text-gray-500 dark:text-slate-400">
            <Icon name="pin" className="h-4 w-4 shrink-0" />
            {institute.address}
          </p>
        </div>
      </div>
    </>
  );
}
