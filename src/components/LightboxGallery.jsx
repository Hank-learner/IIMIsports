import { useEffect, useState } from "react";
import { imageFallback, imageOf } from "../data";
import Icon from "./Icon";

export default function LightboxGallery({
  items = [],
  masonry = false,
  cardHeights = [320, 260, 380, 300, 340],
  className = "",
}) {
  const [active, setActive] = useState(null);

  const close = () => setActive(null);
  const prev = () =>
    setActive((index) => (index - 1 + items.length) % items.length);
  const next = () => setActive((index) => (index + 1) % items.length);

  useEffect(() => {
    if (active === null) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") {
        setActive((index) => (index - 1 + items.length) % items.length);
      }
      if (event.key === "ArrowRight") {
        setActive((index) => (index + 1) % items.length);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, items.length]);

  if (!items.length) return null;

  return (
    <>
      <div
        className={
          masonry
            ? `columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-4 ${className}`.trim()
            : `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`.trim()
        }
      >
        {items.map((item, index) => {
          const height = cardHeights[index % cardHeights.length];

          return (
            <button
              key={item.id || item.caption || item.title || index}
              type="button"
              onClick={() => setActive(index)}
              className="group relative block w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-lg dark:ring-white/10"
            >
              <img
                src={imageOf(item, 480, height)}
                onError={imageFallback(item, 480, height)}
                alt={item.caption || item.title || "Gallery image"}
                width={480}
                height={height}
                loading="lazy"
                className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                  masonry ? "" : "aspect-[4/3]"
                }`}
              />

              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/15 to-transparent p-4 text-left">
                <span>
                  <span className="block text-sm font-semibold text-white">
                    {item.caption || item.title}
                  </span>
                  {item.category && (
                    <span className="mt-1 inline-flex rounded-full bg-white/12 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white/85">
                      {item.category}
                    </span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <Icon name="arrowLeft" className="h-5 w-5" />
            </button>
          )}

          <figure
            className="max-h-[88vh] max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={imageOf(items[active], 1440, 960)}
              onError={imageFallback(items[active], 1440, 960)}
              alt={items[active].caption || items[active].title || "Gallery image"}
              className="max-h-[78vh] w-auto rounded-2xl object-contain"
            />

            <figcaption className="mt-4 text-center text-sm text-white/80">
              <span className="font-semibold text-white">
                {items[active].caption || items[active].title}
              </span>
              {items[active].category && ` • ${items[active].category}`}
              {items.length > 1 && ` • ${active + 1}/${items.length}`}
            </figcaption>
          </figure>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <Icon name="arrowRight" className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
