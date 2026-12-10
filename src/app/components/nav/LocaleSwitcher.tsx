import { Link } from 'react-router'

import { cx } from '../../lib/cx'
import { locales, persistLocale, useLocale } from '../../../i18n/core'
import { localizedUi } from '../../../i18n/ui'

/**
 * Compact IT | EN control. Each option is a real link to the same page in the
 * other language, so it works with keyboard navigation and keeps the current
 * path, query and hash.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  const { locale, switchTo } = useLocale()
  const copy = localizedUi(locale).language

  return (
    <nav aria-label={copy.label} className={cx('flex shrink-0 items-baseline gap-1.5', className)}>
      {locales.map((option, index) => {
        const active = option === locale
        const label = option === 'it' ? copy.it : copy.en

        return (
          <span key={option} className="flex items-baseline gap-1.5">
            {index > 0 && (
              <span aria-hidden="true" className="text-caption text-ink-faint">
                /
              </span>
            )}
            <Link
              to={switchTo(option)}
              hrefLang={option}
              lang={option}
              aria-current={active ? 'true' : undefined}
              aria-label={option === 'it' ? copy.switchToIt : copy.switchToEn}
              title={label}
              onClick={() => persistLocale(option)}
              className={cx(
                'text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300',
                active
                  ? 'text-ink underline decoration-1 underline-offset-4'
                  : 'text-ink-faint hover:text-ink',
              )}
            >
              {option.toUpperCase()}
            </Link>
          </span>
        )
      })}
    </nav>
  )
}
