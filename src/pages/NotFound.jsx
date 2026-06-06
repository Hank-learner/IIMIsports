import { Link } from "react-router-dom";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <Logo className="h-24 w-auto rounded-xl shadow-xl shadow-brand/10" />

      <h1 className="mt-6 font-display text-6xl font-extrabold text-brand sm:text-7xl dark:text-gold">
        404
      </h1>

      <p className="mt-3 text-lg text-gray-600 dark:text-slate-300">
        This page is off the pitch.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-lg bg-gold px-6 py-3 font-bold text-brand transition hover:-translate-y-0.5 hover:brightness-105"
      >
        Back to Home
      </Link>
    </div>
  );
}
