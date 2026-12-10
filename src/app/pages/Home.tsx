import { ArrowUpRight } from 'lucide-react'

import { localizedNav, localizedSite } from '../../i18n/content'
import { LocaleLink as Link, useLocale } from '../../i18n/core'
import { localizedPages } from '../../i18n/pages'

import { Hero } from '../components/home/Hero'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { cx } from '../lib/cx'
import { usePageMeta } from '../lib/meta'

/** Tre ambiti, una riga ciascuno: nessuna card, solo tipografia e filetti. */
function Areas() {
  const { locale } = useLocale()
  const copy = localizedPages(locale).home.areas

  return (
    <Section id="ambiti" spacing="tight">
      <Container>
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <div className="flex items-baseline gap-4">
            <span className="eyebrow text-ink-faint">{copy.index}</span>
            <h2 className="eyebrow text-ink-muted">{copy.eyebrow}</h2>
          </div>
        </div>

        <ul className="mt-8 border-t border-line">
          {copy.items.map((item, index) => (
            <li
              key={item.title}
              className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:items-baseline md:gap-[var(--grid-gap)] md:py-8"
            >
              <span className="index-number text-ink-faint md:col-span-1">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-title md:col-span-6">{item.title}</h3>
              <p className="text-small text-ink-muted md:col-span-4 md:col-start-9">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

/** Quattro destinazioni, senza descrizioni: il dettaglio vive nelle pagine. */
function Explore() {
  const { locale } = useLocale()
  const copy = localizedPages(locale).home.explore
  const items = localizedNav(locale).primary.filter((item) =>
    ['/about', '/experience', '/projects', '/insights'].includes(item.to),
  )

  return (
    <Section id="esplora" tone="quiet" spacing="tight">
      <Container>
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <div className="flex items-baseline gap-4">
            <span className="eyebrow text-ink-faint">{copy.index}</span>
            <h2 className="eyebrow text-ink-muted">{copy.eyebrow}</h2>
          </div>
        </div>

        <ul className="mt-8 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <li
              key={item.to}
              className={cx(
                'border-b border-line',
                index % 2 === 1 && 'sm:border-l',
                index > 0 && 'lg:border-l',
              )}
            >
              <Link
                to={item.to}
                className="group flex min-h-[6.5rem] flex-col justify-between gap-6 p-5 transition-colors duration-300 hover:bg-canvas sm:min-h-[8.5rem] sm:gap-8 sm:p-6"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="eyebrow text-ink-faint">{String(index + 1).padStart(2, '0')}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-ink-faint transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </span>
                <span className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent-ink">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function Home() {
  const { locale } = useLocale()
  const copy = localizedPages(locale).home
  const site = localizedSite(locale)

  usePageMeta({
    title: copy.meta.title,
    description: copy.meta.description,
    path: '/',
    locale,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.name,
      url: `${site.url}/${locale}/`,
      jobTitle: site.role,
      description: copy.meta.description,
      email: `mailto:${site.email}`,
      knowsAbout: copy.areas.items.map((area) => area.title),
      sameAs: site.socials.map((social) => social.href),
    },
  })

  return (
    <>
      <Hero />
      <Areas />
      <Explore />
    </>
  )
}
