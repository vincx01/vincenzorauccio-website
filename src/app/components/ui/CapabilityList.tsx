import { cx } from '../../lib/cx'

export interface Capability {
  title: string
  description?: string
  items?: string[]
}

/**
 * Skill categories as a numbered editorial index. Titles carry the structure;
 * descriptions and grouped items are optional, so the component works with
 * confirmed expertise areas only.
 */
export function CapabilityList({ items, className }: { items: Capability[]; className?: string }) {
  return (
    <ul className={cx('border-t border-line', className)}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className="index-row grid-cols-[2.25rem_1fr] md:grid-cols-[4rem_5fr_4fr] md:gap-x-[var(--grid-gap)]"
        >
          <span className="index-number text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="index-row__title">{item.title}</h3>
          <div className="col-start-2 md:col-start-3">
            {item.description && (
              <p className="max-w-[44ch] text-small text-ink-muted">{item.description}</p>
            )}
            {item.items && item.items.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {item.items.map((entry) => (
                  <li key={entry} className="text-caption text-ink-muted">
                    {entry}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
