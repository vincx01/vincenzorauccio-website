import { localizedSite } from '../../../i18n/content'
import { LocaleLink as Link, useLocale } from '../../../i18n/core'
import { localizedUi } from '../../../i18n/ui'
import { cx } from '../../lib/cx'
import { linkedInUrl } from '../../lib/site-links'
import { NameMark } from '../brand/NameMark'

/** Author block built only from published profile facts. */
export function AuthorCard({ className }: { className?: string }) {
  const { locale } = useLocale()
  const site = localizedSite(locale)
  const copy = localizedUi(locale).author

  return (
    <div className={cx('border-t border-line pt-5', className)}>
      <div className="flex items-center gap-4">
        <img
          src="/images/foto-profilo-autore.png"
          srcSet="/images/foto-profilo-autore-192.png 192w, /images/foto-profilo-autore.png 1090w"
          sizes="(min-width: 640px) 88px, 72px"
          width={1090}
          height={1443}
          alt={copy.photoAlt}
          loading="lazy"
          decoding="async"
          className="h-auto w-18 shrink-0 sm:w-22"
        />
        <div>
          <p className="font-display text-subtitle leading-none">
            <NameMark name={site.name} />
          </p>
          <p className="mt-1.5 text-caption text-ink-faint">{site.role}</p>
        </div>
      </div>
      <p className="mt-4 text-small text-ink-muted">{site.descriptor}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        <Link to="/about" className="link-quiet text-small">
          {copy.about}
        </Link>
        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-quiet text-small"
        >
          LinkedIn
        </a>
        <Link to="/contact" className="link-quiet text-small">
          {copy.contact}
        </Link>
      </div>
    </div>
  )
}
