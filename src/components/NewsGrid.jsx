import { Link } from "react-router-dom";
import { news, imageFallback, imageOf } from "../data";
import Icon from "./Icon";

function NewsCard({ item, featured }) {
  const [w, h] = featured ? [720, 460] : [400, 240];
  const isExternal = /^https?:\/\//.test(item.href);
  const Tag = isExternal ? "a" : Link;
  const linkProps = isExternal
    ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
    : { to: item.href };

  return (
    <Tag
      {...linkProps}
      className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-lg dark:bg-surface dark:ring-white/10 ${
        featured ? "lg:row-span-2" : ""
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={imageOf(item, w, h)}
          onError={imageFallback(item, w, h)}
          alt=""
          width={w}
          height={h}
          className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
            featured ? "aspect-[16/10]" : "aspect-[5/3]"
          }`}
          loading="lazy"
        />

        <span className="absolute left-3 top-3 rounded bg-brand px-2 py-1 text-xs font-bold uppercase tracking-wide text-white">
          {item.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3
          className={`font-bold leading-snug text-ink transition group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-gold ${
            featured ? "text-xl lg:text-2xl" : "text-base"
          }`}
        >
          {item.title}
        </h3>

        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-brand-600 dark:text-gold">
          Read more
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Tag>
  );
}

export default function NewsGrid() {
  const featured = news.find((n) => n.featured);
  const rest = news.filter((n) => !n.featured);

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {featured && <NewsCard item={featured} featured />}

      {rest.map((item) => (
        <NewsCard key={item.id} item={item} />
      ))}
    </div>
  );
}
