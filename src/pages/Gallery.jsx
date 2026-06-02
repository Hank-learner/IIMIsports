import { useState, useEffect } from "react";
import PageHeader from "../components/PageHeader";
import { gallery, imageFallback, imageOf } from "../data";

export default function Gallery() {
  const [active, setActive] = useState(null); // index of opened image

  const close = () => setActive(null);
  const prev = () =>
    setActive((i) => (i - 1 + gallery.length) % gallery.length);
  const next = () =>
    setActive((i) => (i + 1) % gallery.length);

  // Keyboard controls for the lightbox.
  useEffect(() => {
    if (active === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <PageHeader
        kicker="In Pictures"
        title="Gallery"
        subtitle="Moments from the season — fixtures, fests and celebrations across Prabandh Shikhar."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Masonry via CSS columns */}
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {gallery.map((g, i) => {
            const h = [320, 240, 400, 280, 360][i % 5];

            return (
              <button
                key={g.id}
                onClick={() => setActive(i)}
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl shadow-sm ring-1 ring-gray-200 transition hover:shadow-lg dark:ring-white/10"
              >
                <img
                  src={imageOf(g, 400, h)}
                  onError={imageFallback(g, 400, h)}
                  alt={g.caption}
                  width={400}
                  height={h}
                  loading="lazy"
                  className="w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                  <span className="text-sm font-semibold text-white">
                    {g.caption}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Lightbox */}
        {active !== null && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 text-white/80 hover:text-white"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
              className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <figure
              className="max-h-[85vh] max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={imageOf(gallery[active], 1000, 700)}
                onError={imageFallback(gallery[active], 1000, 700)}
                alt={gallery[active].caption}
                className="max-h-[78vh] w-auto rounded-lg object-contain"
              />

              <figcaption className="mt-3 text-center text-sm font-semibold text-white/80">
                {gallery[active].caption} • {active + 1}/{gallery.length}
              </figcaption>
            </figure>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
              className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
