import type { ReactNode } from 'react'

import { cx } from '../../lib/cx'

/**
 * The section heading pattern used across the whole site: an index and eyebrow
 * above a hairline, a display title and an optional description aligned right.
 */
export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  action,
  level = 2,
  className,
}: {
  id?: string
  index?: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  level?: 1 | 2 | 3
  className?: string
}) {
  const Tag = (level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3') as 'h1' | 'h2' | 'h3'
  const descriptionId = id && description ? `${id}-description` : undefined

  return (
    <div className={className}>
      {(index || eyebrow || action) && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-t border-line pt-4">
          <p className="flex items-baseline gap-4">
            {index && <span className="eyebrow text-ink-faint">{index}</span>}
            {eyebrow && <span className="eyebrow text-ink-muted">{eyebrow}</span>}
          </p>
          {action && <div className="text-small">{action}</div>}
        </div>
      )}

      <div className={cx('mt-7 grid gap-6', description ? 'lg:grid-cols-12 lg:gap-[var(--grid-gap)]' : undefined)}>
        <Tag id={id} className={cx('font-display text-title', description ? 'lg:col-span-7' : undefined)}>
          {title}
        </Tag>
        {description && (
          <p
            id={descriptionId}
            className="text-measure text-body text-ink-muted lg:col-span-4 lg:col-start-9 lg:self-end"
          >
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
