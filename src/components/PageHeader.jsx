import Breadcrumbs from "./Breadcrumbs";

// Colorful gradient banner shown at the top of each inner page.

export default function PageHeader({ kicker, title, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-brand-gradient text-white">
      <div className="relative mx-auto max-w-7xl overflow-hidden px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl animate-float-slow" />

        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-pink/20 blur-3xl animate-float-slow"
          style={{ animationDelay: "4s" }}
        />

        <div className="relative">
          <Breadcrumbs className="mb-4" />

          {kicker && (
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold ring-1 ring-white/15">
              {kicker}
            </span>
          )}

          <h1 className="mt-3 text-3xl font-extrabold uppercase leading-[0.95] sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
