import { LocaleLink as Link, useLocale } from '../../i18n/core'
import { localizedPages } from '../../i18n/pages'
import { localizedUi } from '../../i18n/ui'
import { LegalBody } from '../components/editorial/LegalBody'
import { LegalIndex } from '../components/editorial/LegalIndex'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { Section } from '../components/layout/Section'
import { usePageMeta } from '../lib/meta'

/** Informativa privacy: nessun modulo, nessun tracciamento opzionale attivo. */
export function Privacy() {
  const { locale } = useLocale()
  const copy = localizedPages(locale).privacy
  const ui = localizedUi(locale)

  usePageMeta({
    title: copy.meta.title,
    description: copy.meta.description,
    path: '/privacy',
    locale,
  })

  return (
    <>
      <PageIntro eyebrow={copy.legal} title={copy.heading} note={copy.updated} narrow />

      <Section spacing="none">
        <Container width="narrow" className="pb-[var(--section-space-tight)]">
          <LegalIndex sections={copy.sections} label={ui.common.index} />

          <div className="prose-article mt-12">
            <LegalBody sections={copy.sections} />
          </div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
            <Link to="/cookie-policy" className="link-arrow">
              <span>{copy.cookieLink}</span>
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
