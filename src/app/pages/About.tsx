import { localizedCareer, localizedRecognition, localizedSite } from '../../i18n/content'
import { useLocale } from '../../i18n/core'
import { localizedPages } from '../../i18n/pages'
import { PressSection } from '../components/about/PressSection'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { Section } from '../components/layout/Section'
import { SectionHeading } from '../components/layout/SectionHeading'
import { Reveal } from '../components/motion/Reveal'
import { Button } from '../components/ui/Button'
import { TextLink } from '../components/ui/TextLink'
import { usePageMeta } from '../lib/meta'

export function About() {
  const { locale } = useLocale()
  const site = localizedSite(locale)
  const career = localizedCareer(locale)
  const copy = localizedPages(locale).about

  const award = localizedRecognition(locale).find((entry) => !entry.recipient)
  const professionalSkills =
    career.skillGroups.find((group) => group.title === copy.skills.professionalLabel)?.items ?? []

  usePageMeta({
    title: copy.meta.title,
    description: copy.meta.description,
    path: '/about',
    locale,
  })

  return (
    <>
      <PageIntro index="01" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section spacing="none">
        <Container width="wide" className="pb-[clamp(2rem,3vw,3rem)]">
          <nav
            aria-label={copy.navAria}
            className="flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-4"
          >
            {copy.nav.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-baseline gap-2 text-small text-ink-muted transition-colors duration-300 hover:text-ink"
              >
                <span aria-hidden="true" className="eyebrow text-ink-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {section.label}
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      <Section id="profilo" spacing="none">
        <Container width="wide" className="pb-[clamp(3rem,5vw,4.5rem)]">
          <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-12 md:items-start md:gap-[var(--grid-gap)]">
            <figure className="md:col-span-5">
              <img
                src="/images/foto-profilo-transparent.png"
                srcSet="/images/foto-profilo-transparent-545.png 411w, /images/foto-profilo-transparent.png 1090w"
                sizes="(min-width: 768px) 40vw, 90vw"
                width={1090}
                height={1443}
                alt={copy.imageAlt}
                loading="eager"
                decoding="async"
                className="mx-auto h-auto w-full max-w-[24rem] sm:max-w-[28rem] lg:mx-0 lg:max-w-[26rem]"
              />
            </figure>

            <dl className="border-t border-line md:col-span-6 md:col-start-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line py-4">
                <dt className="eyebrow text-ink-faint">{copy.facts.role}</dt>
                <dd className="text-small text-ink-muted">{site.role}</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line py-4">
                <dt className="eyebrow text-ink-faint">{copy.facts.today}</dt>
                <dd className="text-small text-ink-muted">{copy.todayValue}</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line py-4">
                <dt className="eyebrow text-ink-faint">{copy.facts.leadership}</dt>
                <dd className="max-w-[34ch] text-right text-small text-ink-muted">
                  {copy.leadershipValue}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line py-4">
                <dt className="eyebrow text-ink-faint">{copy.facts.focus}</dt>
                <dd className="text-right text-small text-ink-muted">{copy.focusValue}</dd>
              </div>
              {award && (
                <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line py-4">
                  <dt className="eyebrow text-ink-faint">{copy.facts.recognition}</dt>
                  <dd className="text-right text-small text-ink-muted">
                    {award.title}, {award.date}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </Container>
      </Section>

      <Section id="lavoro" spacing="none" className="pb-[clamp(3.5rem,6vw,5.5rem)]">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
            <p className="flex items-baseline gap-4">
              <span className="eyebrow text-ink-faint">{copy.work.index}</span>
              <span className="eyebrow text-ink-muted">{copy.work.eyebrow}</span>
            </p>
            <p className="eyebrow text-ink-faint">PwC Italy · Caserta</p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <h2 className="max-w-[13ch] font-display text-headline lg:col-span-6">
              {copy.work.title}
            </h2>

            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal>
                {copy.work.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? 'text-lead text-ink-muted'
                        : 'mt-5 border-t border-line pt-5 text-body text-ink-muted'
                    }
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="mt-8">
                  <TextLink to="/experience">{copy.work.link}</TextLink>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="competenze" tone="quiet">
        <Container>
          <SectionHeading
            index={copy.skills.index}
            eyebrow={copy.skills.eyebrow}
            title={copy.skills.title}
            description={copy.skills.description}
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <div className="lg:col-span-5">
              <h3 className="text-subtitle">{copy.skills.technicalTitle}</h3>
              <p className="mt-3 text-body text-ink-muted">{copy.skills.technicalText}</p>
              <p className="mt-6 border-t border-line pt-4 text-small text-ink-muted">
                {career.languages.map((entry) => `${entry.language}: ${entry.level}`).join('. ')}.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <h3 className="eyebrow text-ink-faint">{copy.skills.professionalLabel}</h3>
              <ul className="mt-3 border-t border-line">
                {professionalSkills.map((skill, index) => (
                  <li
                    key={skill}
                    className="flex items-baseline gap-4 border-b border-line py-3 text-small text-ink-muted"
                  >
                    <span className="eyebrow w-5 shrink-0 text-ink-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {skill}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <TextLink to="/experience#competenze">{copy.skills.link}</TextLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="metodo">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
            <p className="flex items-baseline gap-4">
              <span className="eyebrow text-ink-faint">{copy.method.index}</span>
              <span className="eyebrow text-ink-muted">{copy.method.eyebrow}</span>
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <h2 className="max-w-[12ch] font-display text-title lg:col-span-4">
              {copy.method.title}
            </h2>

            <dl className="border-t border-line lg:col-span-7 lg:col-start-6">
              {copy.method.entries.map((entry, index) => (
                <div
                  key={entry.title}
                  className="grid gap-2 border-b border-line py-6 md:grid-cols-[3rem_1fr] md:gap-x-6"
                >
                  <span className="eyebrow text-ink-faint">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <dt className="text-subtitle">{entry.title}</dt>
                    <dd className="mt-2 max-w-[56ch] text-small text-ink-muted">{entry.text}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      <Section id="riconoscimenti" tone="quiet">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
            <p className="flex items-baseline gap-4">
              <span className="eyebrow text-ink-faint">{copy.recognition.index}</span>
              <span className="eyebrow text-ink-muted">{copy.recognition.eyebrow}</span>
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <h2 className="max-w-[14ch] font-display text-title lg:col-span-4">
              {copy.recognition.title}
            </h2>

            <div className="lg:col-span-7 lg:col-start-6">
              {award ? (
                <div className="border-t border-line pt-5">
                  <p className="eyebrow text-ink-faint">{award.kind}</p>
                  <h3 className="mt-3 text-subtitle">{award.title}</h3>
                  <p className="mt-2 text-small text-ink-muted">
                    {award.organisation} · {award.date}
                  </p>
                  <p className="mt-4 max-w-[56ch] text-small text-ink-muted">{award.summary}</p>
                  <div className="mt-6">
                    <TextLink to="/recognition">{copy.recognition.link}</TextLink>
                  </div>
                </div>
              ) : (
                <p className="border-t border-line pt-5 text-small text-ink-muted">
                  {copy.recognition.empty}
                </p>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <PressSection />

      <Section tone="dark">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <div className="lg:col-span-7">
              <p className="eyebrow text-ink-faint">{copy.contact.eyebrow}</p>
              <h2 className="mt-4 max-w-[16ch] font-display text-headline">{copy.contact.title}</h2>
              <p className="text-measure mt-5 text-lead text-ink-muted">{copy.contact.lead}</p>
            </div>
            <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:col-start-9 lg:justify-end">
              <Button href={`mailto:${site.email}`} arrow>
                {copy.contact.primary}
              </Button>
              <Button to="/experience" variant="secondary">
                {copy.contact.secondary}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
