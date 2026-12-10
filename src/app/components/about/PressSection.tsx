import { ArrowUpRight, FileText, Plus } from 'lucide-react'

import { pressEntries, type PressWordmark } from '../../../data/press'
import { useLocale, type Locale } from '../../../i18n/core'
import { localizedPages } from '../../../i18n/pages'
import { cx } from '../../lib/cx'
import { Container } from '../layout/Container'
import { Section } from '../layout/Section'

const wordmarkClass: Record<PressWordmark, string> = {
  caps: 'font-display text-caption font-semibold uppercase tracking-[0.22em] text-ink',
  tight: 'font-display text-small font-medium tracking-[-0.02em] text-ink',
  editorial: 'font-display text-subtitle font-medium tracking-[-0.03em] text-ink',
  institutional: 'text-caption uppercase tracking-[0.14em] text-ink-muted',
}

/** `YYYY-MM` dates carry month and year only, so no day is displayed. */
function formatDate(iso: string, locale: Locale) {
  const monthOnly = iso.length === 7
  return new Intl.DateTimeFormat(locale === 'it' ? 'it-IT' : 'en-GB', {
    ...(monthOnly ? {} : { day: 'numeric' as const }),
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(monthOnly ? `${iso}-01T00:00:00Z` : `${iso}T00:00:00Z`))
}

/**
 * Rassegna stampa: un indice editoriale. Le testate sono composte in
 * tipografia, perché non è disponibile un logo ufficiale affidabile per queste
 * pubblicazioni; il documento istituzionale si distingue per etichetta e icona.
 */
export function PressSection() {
  const { locale } = useLocale()
  const copy = localizedPages(locale).about.press

  return (
    <Section id="rassegna-stampa" labelledBy="rassegna-stampa-title">
      <Container>
        <div className="flex items-baseline gap-4 border-t border-line pt-4">
          <span className="eyebrow text-ink-faint">{copy.index}</span>
          <span className="eyebrow text-ink-muted">{copy.eyebrow}</span>
        </div>

        <div className="mt-7 grid gap-x-[var(--grid-gap)] gap-y-4 lg:grid-cols-12">
          <h2 id="rassegna-stampa-title" className="font-display text-title lg:col-span-6">
            {copy.title}
          </h2>
          <p className="text-measure text-body text-ink-muted lg:col-span-5 lg:col-start-8 lg:self-end">
            {copy.subtitle}
          </p>
        </div>

        <ul className="mt-10 grid border-t border-line lg:grid-cols-2 lg:gap-x-12">
          {pressEntries.map((entry) => (
            <li key={entry.id} className="min-w-0 border-b border-line">
              <a
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-6 py-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className={cx('block', wordmarkClass[entry.wordmark])}>{entry.source}</span>
                    {entry.sourceDetail && (
                      <span className="text-caption text-ink-faint">{entry.sourceDetail}</span>
                    )}
                  </div>

                  {entry.kind !== 'article' && (
                    <span className="eyebrow mt-3 block text-ink-faint">
                      {entry.kind === 'document' ? copy.documentLabel : copy.awardLabel}
                    </span>
                  )}

                  <h3 className="mt-1.5 max-w-[44ch] font-display text-[1.0625rem] font-medium leading-[1.35] tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
                    {entry.title}
                  </h3>

                  {entry.dateISO && (
                    <time dateTime={entry.dateISO} className="mt-2 block text-caption text-ink-faint">
                      {formatDate(entry.dateISO, locale)}
                    </time>
                  )}
                  <span className="sr-only">{copy.external}</span>
                </div>

                {entry.kind === 'document' ? (
                  <FileText
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-ink-faint transition-colors duration-300 group-hover:text-accent-ink"
                  />
                ) : (
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-ink-faint transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                  />
                )}
              </a>
            </li>
          ))}

          <li className="min-w-0 border-b border-line">
            <div className="flex items-start justify-between gap-6 py-5">
              <div>
                <span className="eyebrow text-ink-faint">{copy.comingSoon.label}</span>
                <h3 className="mt-1.5 font-display text-[1.0625rem] font-medium leading-[1.35] tracking-[-0.015em] text-ink">
                  {copy.comingSoon.title}
                </h3>
                <p className="mt-2 max-w-[44ch] text-small text-ink-muted">{copy.comingSoon.text}</p>
              </div>
              <Plus aria-hidden="true" className="mt-1 size-4 shrink-0 text-ink-faint" />
            </div>
          </li>
        </ul>
      </Container>
    </Section>
  )
}
