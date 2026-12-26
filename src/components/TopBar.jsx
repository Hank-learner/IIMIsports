import { Link } from "react-router-dom";
import { institute } from "../data";

// Thin utility strip above the sticky nav: institute motto on the left,
// quick external links on the right. Scrolls away with the page.
export default function TopBar() {
  return (
    <div className="bg-ink text-white dark:bg-black/60">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <span className="font-semibold text-gold">
            {institute.motto}
          </span>

          <span className="hidden text-white/50 sm:inline">
            · {institute.mottoMeaning}
          </span>
        </p>

        <nav className="flex items-center gap-4">
          <a
            href="https://iimidr.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 transition hover:text-white"
          >
            iimidr.ac.in
          </a>

          <Link
            to="/contact"
            className="hidden text-white/70 transition hover:text-white sm:inline"
          >
            Contact
          </Link>
        </nav>
      </div>
    </div>
  );
}
