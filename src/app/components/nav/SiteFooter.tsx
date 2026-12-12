import { ArrowUp } from 'lucide-react'

import { localizedNav, localizedSite } from '../../../i18n/content'
import { LocaleLink as Link, useLocale } from '../../../i18n/core'
import { localizedUi } from '../../../i18n/ui'
import { NameMark } from '../brand/NameMark'
import { useConsent } from '../consent/CookieConsent'
import { Container } from '../layout/Container'

/**
 * Footer in three areas: contact, navigation and legal. The name closes the
 * page as a masthead, the same device that opens the homepage.
 */
export function SiteFooter() {
  const year = new Date().getFullYear()
  const { openPreferences } = useConsent()
  const { locale } = useLocale()
  const site = localizedSite(locale)
  const { footer } = localizedNav(locale)
  const copy = localizedUi(locale).footer

  return (
    <footer data-surface="dark" className="bg-canvas text-ink">
      <Container width="wide" className="pt-[clamp(3rem,5vw,4.5rem)]">
        <div className="grid gap-10 border-b border-line pb-10 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ink-faint">{copy.contactLabel}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block break-words font-display text-[clamp(1.05rem,1.6vw,1.35rem)] leading-tight tracking-[-0.02em] transition-colors duration-300 hover:text-accent-ink"
            >
              {site.email}
            </a>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-quiet text-small"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={copy.navAria} className="lg:col-span-4">
            <p className="eyebrow text-ink-faint">{copy.navLabel}</p>
            <ul className="mt-4 flex flex-col border-t border-line">
              {footer.map((item, index) => (
                <li key={item.to} className="border-b border-line">
                  <Link
                    to={item.to}
                    className="group flex items-baseline justify-between gap-4 py-2.5 text-small text-ink-muted transition-colors duration-300 hover:text-ink"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="eyebrow text-ink-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:col-span-3">
            <div>
              <p className="eyebrow text-ink-faint">
                <NameMark name={site.name} />
              </p>
              <p className="mt-3 text-small text-ink-muted">{site.descriptor}</p>
            </div>
            <a
              href="#main-content"
              className="group inline-flex w-fit items-center gap-2 text-caption uppercase tracking-[0.16em] text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              <ArrowUp
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              {copy.backToTop}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-5 text-caption text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} <NameMark name={site.name} />
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy" className="link-quiet text-caption">
              {copy.privacy}
            </Link>
            <Link to="/cookie-policy" className="link-quiet text-caption">
              {copy.cookies}
            </Link>
            <button type="button" onClick={openPreferences} className="link-quiet text-caption">
              {copy.preferences}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-t border-line pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-4 sm:pb-6"
        >
          <p className="font-display text-[clamp(2.1rem,8.4vw,7rem)] leading-[0.9] tracking-[-0.055em] text-ink">
            <NameMark name={site.name} />
          </p>
        </div>
      </Container>
    </footer>
  )
}
