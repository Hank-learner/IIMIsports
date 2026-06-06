import { Link } from "react-router-dom";
import { navLinks, institute, programs } from "../data";
import Logo from "./Logo";

const social = ["IG", "YT", "X", "LI"];

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo
                className="h-14 w-auto shrink-0 rounded-md"
                alt=""
              />

              <span className="font-display text-lg font-extrabold">
                IIM INDORE{" "}
                <span className="text-gradient">SPORTS</span>
              </span>
            </div>

            <p className="mt-4 text-sm text-white/60">
              The sporting community of IIM Indore — est. {institute.founded}.
            </p>

            <p className="mt-2 text-xs italic text-gold">
              "{institute.motto}"
            </p>

            <div className="mt-4 flex gap-2">
              {social.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold transition hover:bg-gold hover:text-brand"
                  aria-label={s}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gold">
              Explore
            </h3>

            <ul className="mt-3 space-y-2">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gold">
              Programmes
            </h3>

            <ul className="mt-3 space-y-2">
              {programs.map((p) => (
                <li key={p.code} className="text-sm text-white/70">
                  <span className="font-semibold text-white">
                    {p.code}
                  </span>{" "}
                  — {p.note}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gold">
              Reach Us
            </h3>

            <p className="mt-3 text-sm text-white/70">
              {institute.address}
            </p>

            <a
              href={institute.inventoryFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-md bg-gold px-4 py-2 text-sm font-bold text-brand transition hover:brightness-105"
            >
              Equipment Inventory ↗
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} IIM Indore Sports. Student-built demo
            portal — not an official site.
          </p>

          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
              Privacy
            </a>

            <a href="#" className="hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
