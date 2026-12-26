import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import {
  committeeIntro,
  committeeMembers,
  committeeStructure,
  imageFallback,
  imageOf,
  institute,
} from "../data";

export default function Committee() {
  return (
    <>
      <PageHeader
        kicker="Sports Committee"
        title="Committee"
        subtitle="Mission, committee structure, contact information, and member profiles for the student team that stewards sport at IIM Indore."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal as="section" className="surface p-6 sm:p-8">
          <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            {committeeIntro}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {committeeStructure.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 80}
                className="rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-200 dark:bg-surface-2 dark:ring-white/10"
              >
                <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm text-gray-600 dark:text-slate-300">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-600 dark:text-gold">
                Committee Members
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-ink dark:text-white">
                Team SportsCom
              </h2>
            </div>

            <div className="rounded-2xl bg-brand-gradient px-5 py-4 text-right text-white">
              <p className="text-xs font-bold uppercase tracking-wide text-white/70">
                Contact
              </p>
              <p className="mt-1 text-sm font-semibold text-gold">
                {institute.email}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {committeeMembers.map((member, index) => (
              <Reveal
                key={`${member.name}-${member.id}`}
                delay={(index % 4) * 70}
                className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 dark:bg-surface dark:ring-white/10"
              >
                <img
                  src={imageOf(member, 320, 360)}
                  onError={imageFallback(member, 320, 360)}
                  alt={member.name}
                  width={320}
                  height={360}
                  loading="lazy"
                  className="aspect-[4/4.6] w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink dark:text-white">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-slate-500">
                    {member.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
