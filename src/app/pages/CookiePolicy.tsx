import { LocaleLink as Link, useLocale } from '../../i18n/core'
import { localizedPages } from '../../i18n/pages'
import { localizedUi } from '../../i18n/ui'
import { LegalBody, legalSectionId } from '../components/editorial/LegalBody'
import { LegalIndex } from '../components/editorial/LegalIndex'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { Section } from '../components/layout/Section'
import { usePageMeta } from '../lib/meta'

/** Cookie policy basata su ciò che il sito usa realmente: localStorage e lingua. */
export function CookiePolicy() {
  const { locale } = useLocale()
  const copy = localizedPages(locale).cookies
  const ui = localizedUi(locale)

  usePageMeta({
    title: copy.meta.title,
    description: copy.meta.description,
    path: '/cookie-policy',
    locale,
  })

  return (
    <>
      <PageIntro eyebrow={copy.legal} title={copy.heading} note={copy.updated} narrow />

      <Section spacing="none">
        <Container width="narrow" className="pb-[var(--section-space-tight)]">
          <LegalIndex sections={copy.sections} label={ui.common.index} />

          <div className="prose-article mt-12">
            {copy.sections.map((section, index) =>
              index === 3 ? (
                <section key={section.heading} id={legalSectionId(index)}>
                  <h2>{section.heading}</h2>
                  <div className="not-prose mt-6 overflow-x-auto">
                    <table className="w-full min-w-[34rem] border-collapse text-left text-small">
                      <thead>
                        <tr className="border-b border-line-strong">
                          <th className="py-3 pr-4 font-medium">{copy.table.category}</th>
                          <th className="py-3 pr-4 font-medium">{copy.table.status}</th>
                          <th className="py-3 font-medium">{copy.table.use}</th>
                        </tr>
                      </thead>
                      <tbody className="text-ink-muted">
                        {copy.table.rows.map((row) => (
                          <tr key={row.category} className="border-b border-line align-top">
                            <th className="py-4 pr-4 font-medium text-ink">{row.category}</th>
                            <td className="py-4 pr-4">{row.status}</td>
                            <td className="py-4">{row.use}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ) : (
                <LegalBody
                  key={section.heading || 'intro'}
                  sections={[section]}
                  id={legalSectionId(index)}
                />
              ),
            )}
          </div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
            <Link to="/privacy" className="link-arrow">
              <span>{copy.privacyLink}</span>
            </Link>
            <Link to="/contact" className="link-quiet text-small">
              {copy.contactLink}
            </Link>
          </div>
        </Container>
      </Section>
    </>
  )
}
