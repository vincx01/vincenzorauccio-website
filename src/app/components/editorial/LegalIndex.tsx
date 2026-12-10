import type { LegalSection } from '../../../i18n/pages'
import { legalSectionId } from './LegalBody'

/**
 * Short table of contents for the legal pages. It lists only the sections that
 * have a heading and links to the same anchors used by the body.
 */
export function LegalIndex({
  sections,
  label,
}: {
  sections: ReadonlyArray<LegalSection>
  label: string
}) {
  const items = sections
    .map((section, index) => ({ heading: section.heading, index }))
    .filter((item) => item.heading.length > 0)

  return (
    <nav aria-label={label} className="border-t border-line pt-4">
      <p className="eyebrow text-ink-faint">{label}</p>
      <ol className="mt-4 grid gap-x-10 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.index} className="border-b border-line">
            <a
              href={`#${legalSectionId(item.index)}`}
              className="flex items-baseline gap-3 py-2.5 text-small text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              <span aria-hidden="true" className="eyebrow shrink-0 text-ink-faint">
                {String(item.index).padStart(2, '0')}
              </span>
              {item.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
