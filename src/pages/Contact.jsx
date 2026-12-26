import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import {
  committeeMembers,
  imageFallback,
  imageOf,
  institute,
} from "../data";
import Icon from "../components/Icon";

export default function Contact() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Sports Committee"
        subtitle="Contact the Sports Committee of Indian Institute of Management Indore and connect with the student team behind the campus sporting ecosystem."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal as="section" className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="surface p-6 sm:p-8">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink dark:text-white">
              {institute.fullCommitteeName}
            </h2>
            <p className="mt-2 text-sm font-semibold text-gold">
              {institute.motto} • {institute.mottoMeaning}
            </p>

            <div className="mt-6 space-y-4 text-sm text-gray-600 dark:text-slate-300">
              <a
                href={`mailto:${institute.email}`}
                className="flex items-center gap-3 transition hover:text-brand-600 dark:hover:text-gold"
              >
                <Icon name="mail" className="h-5 w-5 shrink-0" />
                {institute.email}
              </a>

              <a
                href={institute.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-brand-600 dark:hover:text-gold"
              >
                <Icon name="instagram" className="h-5 w-5 shrink-0" />
                {institute.instagramHandle}
              </a>

              <div className="flex items-start gap-3">
                <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  {institute.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-200 dark:ring-white/10">
            <iframe
              title="IIM Indore campus location"
              src={institute.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full sm:h-[440px]"
              allowFullScreen
            />
          </div>
        </Reveal>

        <div className="mt-14">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-600 dark:text-gold">
              Committee Members
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-ink dark:text-white">
              Meet SportsCom
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {committeeMembers.map((member, index) => (
              <Reveal
                key={`${member.name}-${member.id}`}
                delay={(index % 4) * 70}
                className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 dark:bg-surface dark:ring-white/10"
              >
                <img
                  src={imageOf(member, 320, 320)}
                  onError={imageFallback(member, 320, 320)}
                  alt={member.name}
                  width={320}
                  height={320}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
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
