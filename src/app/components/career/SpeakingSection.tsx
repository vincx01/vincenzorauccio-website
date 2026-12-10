import { localizedSpeaking } from '../../../i18n/content'
import { useLocale, type Locale } from '../../../i18n/core'
import { localizedPages } from '../../../i18n/pages'
import { Container } from '../layout/Container'
import { Section } from '../layout/Section'

/** A full ISO date is formatted in the interface language; no day is invented. */
function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'it' ? 'it-IT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`))
}

/**
 * Conferenze e interventi: due voci editoriali legate all'esperienza presso
 * l'Ordine degli Ingegneri. Nessuna immagine o logo: solo tipografia e filetti.
 */
export function SpeakingSection() {
  const { locale } = useLocale()
  const copy = localizedPages(locale).experience.speaking
  const engagements = localizedSpeaking(locale)

  return (
    <Section id="conferenze" spacing="tight" labelledBy="conferenze-title">
      <Container>
        <div className="border-t border-line pt-5">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <div className="lg:col-span-4">
              <p className="eyebrow text-ink-faint">{copy.eyebrow}</p>
              <h2 id="conferenze-title" className="mt-4 max-w-[15ch] font-display text-title">
                {copy.title}
              </h2>
              <p className="mt-4 max-w-[38ch] text-small text-ink-muted">{copy.intro}</p>
              <a
                href="#ordine-ingegneri-caserta"
                className="link-quiet mt-5 block max-w-[38ch] text-caption text-ink-faint"
              >
                {copy.roleLink}
              </a>
            </div>

            <ol className="border-t border-line lg:col-span-7 lg:col-start-6">
              {engagements.map((entry, index) => (
                <li key={entry.id} className="border-b border-line py-6 lg:py-7">
                  <div className="grid gap-4 md:grid-cols-[3rem_1fr] md:gap-x-6">
                    <span className="index-number text-ink-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div>
                      <p className="eyebrow text-ink-faint">{entry.kicker}</p>
                      <h3 className="mt-2 max-w-[34ch] font-display text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.14] tracking-[-0.028em]">
                        {entry.title}
                      </h3>

                      {entry.eventTitle && (
                        <p className="mt-2 max-w-[56ch] text-small text-ink">
                          <span className="text-ink-faint">{copy.eventLabel}: </span>
                          {entry.eventTitle}
                        </p>
                      )}

                      <p className="mt-1 text-small text-ink-muted">{entry.organisation}</p>
                      {entry.organisationDetail && (
                        <p className="text-caption text-ink-faint">{entry.organisationDetail}</p>
                      )}

                      <p className="mt-4 max-w-[58ch] text-small text-ink-muted">{entry.description}</p>

                      {entry.originalTitle && (
                        <p className="mt-2 max-w-[58ch] text-caption text-ink-faint">
                          {copy.originalTitleLabel}: {entry.originalTitle}
                        </p>
                      )}

                      {(entry.dateISO || entry.meta.length > 0) && (
                        <dl className="mt-5 grid gap-x-8 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
                          {entry.dateISO && (
                            <div>
                              <dt className="eyebrow text-ink-faint">{copy.dateLabel}</dt>
                              <dd className="mt-1 text-small text-ink">
                                <time dateTime={entry.dateISO}>{formatDate(entry.dateISO, locale)}</time>
                              </dd>
                            </div>
                          )}
                          {entry.meta.map((item) => (
                            <div key={item.label}>
                              <dt className="eyebrow text-ink-faint">{item.label}</dt>
                              <dd className="mt-1 text-small text-ink">{item.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {entry.links && entry.links.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                          {entry.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-arrow text-small"
                            >
                              {link.label}
                              <span className="sr-only"> — {copy.external}</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  )
}
