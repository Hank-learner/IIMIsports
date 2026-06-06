import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { navLinks, institute } from "../data";
import Logo from "./Logo";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wide transition after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold after:transition-transform after:duration-300 ${
      isActive
        ? "text-white after:scale-x-100"
        : "text-white/75 hover:text-white after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-brand text-white shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
          <Logo
            className="h-10 w-auto shrink-0 rounded-md sm:h-12"
            alt=""
          />

          <span className="font-display text-base font-extrabold uppercase leading-none tracking-wide sm:text-xl">
            IIM Indore <span className="text-gradient">Sports</span>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="ml-4 hidden items-center gap-0.5 xl:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={linkClass}
              end={l.to === "/"}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <ThemeToggle />

          {/* Inventory → external Google Form */}
          <a
            href={institute.inventoryFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-md bg-gold px-4 py-2 text-sm font-bold text-brand transition hover:-translate-y-0.5 hover:brightness-105 sm:inline-flex"
          >
            <Icon name="clipboard" className="h-4 w-4" />
            Inventory
          </a>

          <button
            className="inline-flex cursor-pointer rounded-md p-2 text-white transition hover:bg-white/10 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <nav
        className={`overflow-hidden border-white/10 bg-brand-700 transition-[max-height] duration-300 ease-out xl:hidden ${
          open ? "max-h-[28rem] border-t" : "max-h-0"
        }`}
      >
        <div className="space-y-1 px-4 py-3">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2.5 text-base font-semibold uppercase tracking-wide transition ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-white/90 hover:bg-white/10"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          <a
            href={institute.inventoryFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-gold px-3 py-2.5 text-base font-bold text-brand"
          >
            <Icon name="clipboard" className="h-4 w-4" />
            Inventory Form ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
