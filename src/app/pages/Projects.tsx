import { localizedProjects, localizedSite } from '../../i18n/content'
import { useLocale } from '../../i18n/core'
import { localizedPages } from '../../i18n/pages'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { Section } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { Media } from '../components/ui/Media'
import { TextLink } from '../components/ui/TextLink'
import { usePageMeta } from '../lib/meta'

export function Projects() {
  const { locale } = useLocale()
  const site = localizedSite(locale)
  const projects = localizedProjects(locale)
  const copy = localizedPages(locale).projects

  usePageMeta({
    title: copy.meta.title,
    description: copy.meta.description,
    path: '/projects',
    locale,
  })

  return (
    <>
      <PageIntro index="03" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      {projects.map((project, index) => (
        <Section
          key={project.slug}
          id={project.slug}
          tone={index % 2 === 1 ? 'quiet' : 'light'}
          spacing={index === 0 ? 'none' : 'default'}
          className={index === 0 ? 'pb-[var(--section-space)]' : undefined}
        >
          <Container width="wide">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
              <div className={index % 2 === 1 ? 'lg:order-2 lg:col-span-7 lg:col-start-6' : 'lg:col-span-7'}>
                <Media
                  src={project.image.src}
                  alt={project.image.alt}
                  ratio="16/9"
                  priority={index === 0}
                />
              </div>

              <div
                className={
                  index % 2 === 1 ? 'lg:order-1 lg:col-span-4' : 'lg:col-span-4 lg:col-start-9'
                }
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-4">
                  <p className="eyebrow text-ink-faint">
                    {String(index + 1).padStart(2, '0')} · {project.category}
                  </p>
                  <span className="eyebrow text-ink-faint">{project.year}</span>
                </div>

                <h2 className="mt-5 font-display text-headline">{project.name}</h2>
                <p className="mt-4 text-lead text-ink-muted">{project.summary}</p>
                <p className="mt-4 text-body text-ink-muted">{project.description}</p>

                <dl className="mt-8 border-t border-line">
                  {project.facts.map((fact) => (
                    <div key={fact.label} className="border-b border-line py-3">
                      <dt className="eyebrow text-ink-faint">{fact.label}</dt>
                      <dd className="mt-1 text-small text-ink-muted">{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Button href={project.href} size="sm" arrow>
                    {copy.visit}
                  </Button>
                  {project.articleSlug && (
                    <TextLink to={`/${project.articleSlug}`}>{copy.article}</TextLink>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      ))}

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
              <Button to="/about" variant="secondary">
                {copy.contact.secondary}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
