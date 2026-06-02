import { Link } from "react-router-dom";
import Icon from "./Icon";

// Reusable section heading with an optional "see more" link.
export default function SectionTitle({
  title,
  accent = "gold",
  to,
  linkText,
}) {
  const bar = {
    gold: "bg-gold",
    magenta: "bg-magenta",
    brand: "bg-brand",
    pink: "bg-pink",
    teal: "bg-teal",
  }[accent];

  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="flex items-center gap-3 text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl dark:text-white">
        <span className={`inline-block h-7 w-1.5 rounded-full ${bar}`} />
        {title}
      </h2>

      {to && (
        <Link
          to={to}
          className="group inline-flex shrink-0 items-center gap-1 text-sm font-bold text-brand-600 hover:underline dark:text-gold"
        >
          {linkText || "View all"}

          <Icon
            name="arrowRight"
            className="h-4 w-4 transition group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}