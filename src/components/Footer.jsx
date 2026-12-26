import { Link } from "react-router-dom";
import { footerLinks, institute } from "../data";
import Logo from "./Logo";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.75fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-16 w-auto rounded-md" alt="" />

              <div>
                <p className="font-display text-xl font-extrabold uppercase leading-none tracking-wide">
                  IIM Indore Sports Committee
                </p>
                <p className="mt-2 text-sm text-gold">
                  {institute.motto}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
              {institute.mottoMeaning}. Sports at IIM Indore extend the institute's
              belief in holistic management by building leadership, resilience,
              teamwork, and community through competition.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gold">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gold">
              Reach Us
            </h3>

            <div className="mt-4 space-y-3 text-sm text-white/75">
              <a
                href={`mailto:${institute.email}`}
                className="flex items-center gap-2 transition hover:text-white"
              >
                <Icon name="mail" className="h-4 w-4 shrink-0" />
                {institute.email}
              </a>

              <a
                href={institute.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <Icon name="instagram" className="h-4 w-4 shrink-0" />
                {institute.instagramHandle}
              </a>

              <p className="flex gap-2">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{institute.address}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright {new Date().getFullYear()} Indian Institute of Management
            Indore Sports Committee
          </p>

          <div className="flex gap-4">
            <Link to="/committee" className="hover:text-white">
              Committee
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
