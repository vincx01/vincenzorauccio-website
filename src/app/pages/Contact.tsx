import { ArrowUpRight } from 'lucide-react'

import { localizedSite } from '../../i18n/content'
import { LocaleLink as Link, useLocale } from '../../i18n/core'
import { localizedPages } from '../../i18n/pages'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { Section } from '../components/layout/Section'
import { usePageMeta } from '../lib/meta'

/**
 * Contatti: una sola azione principale, la mail. LinkedIn, GitHub e Instagram
 * restano come riferimenti professionali secondari.
 */
export function Contact() {
  const { locale } = useLocale()
  const site = localizedSite(locale)
  const copy = localizedPages(locale).contact

  usePageMeta({
    title: copy.meta.title,
    description: copy.meta.description,
    path: '/contact',
    locale,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      url: `${site.url}/${locale}/contact`,
      inLanguage: locale,
      mainEntity: {
        '@type': 'Person',
        name: site.name,
        url: `${site.url}/${locale}/`,
        jobTitle: site.role,
        email: `mailto:${site.email}`,
        sameAs: site.socials.map((social) => social.href),
      },
    },
  })

  return (
    <>
      <PageIntro index="06" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section tone="dark" spacing="none" className="mt-[clamp(1rem,3vw,2.5rem)]">
        <Container width="wide" className="py-[clamp(3.5rem,7vw,6.5rem)]">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <div className="lg:col-span-7">
              <p className="eyebrow text-ink-faint">{copy.email}</p>
              <a
                href={`mailto:${site.email}`}
                className="group mt-5 inline-flex max-w-full items-start gap-3 font-display text-[clamp(1.4rem,3vw,2.75rem)] leading-[1.05] tracking-[-0.04em] transition-colors duration-300 hover:text-accent-ink"
              >
                <span className="break-words">{site.email}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-2 size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-7"
                />
              </a>
              <p className="mt-4 text-small text-ink-muted">{copy.opensClient}</p>

              <p className="text-measure mt-10 max-w-[46ch] border-t border-line pt-5 text-body text-ink-muted">
                {copy.body}
              </p>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <dl className="border-t border-line">
                {site.socials.map((social) => (
                  <div key={social.label} className="border-b border-line py-4">
                    <dt className="eyebrow text-ink-faint">{social.label}</dt>
                    <dd className="mt-2">
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-quiet inline-flex items-center gap-2 text-small"
                      >
                        {social.handle}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="tight">
        <Container width="wide">
          <div className="grid gap-4 border-t border-line pt-5 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <p className="lg:col-span-4">
              <span className="eyebrow text-ink-faint">{copy.privacyLabel}</span>
            </p>
            <p className="text-measure text-small text-ink-muted lg:col-span-7">
              {copy.privacyText}
              <Link to="/privacy" className="link-quiet">
                {copy.privacyLink}
              </Link>
              . {copy.cookieText}
              <Link to="/cookie-policy" className="link-quiet">
                {copy.cookieLink}
              </Link>
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}
