import type { ReactNode } from 'react'

import { cx } from '../../lib/cx'
import { Container } from './Container'
import { Section } from './Section'

export interface PageIntroMeta {
  label: string
  value: string
}

/**
 * Page masthead: the numbered rule, the page title and the lead paragraph.
 * Every inner page starts with it so the hierarchy is identical everywhere.
 */
export function PageIntro({
  index,
  eyebrow,
  title,
  lead,
  note,
  meta,
  narrow = false,
  actions,
  className,
}: {
  index?: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  note?: ReactNode
  meta?: PageIntroMeta[]
  narrow?: boolean
  actions?: ReactNode
  className?: string
}) {
  return (
    <Section spacing="none" className={className}>
      <Container
        width={narrow ? 'narrow' : 'wide'}
        className="pt-[clamp(2.75rem,5vw,4.5rem)] pb-[clamp(2.5rem,4vw,3.5rem)]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
          <p className="flex items-baseline gap-4">
            {index && <span className="eyebrow text-ink-faint">{index}</span>}
            <span className="eyebrow text-ink-muted">{eyebrow}</span>
          </p>
          {meta && meta.length > 0 && (
            <dl className="flex flex-wrap items-baseline gap-x-8 gap-y-1">
              {meta.map((item) => (
                <div key={item.label} className="flex items-baseline gap-2">
                  <dt className="eyebrow text-ink-faint">{item.label}</dt>
                  <dd className="text-caption text-ink-muted">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className={cx('mt-8 grid gap-8', !narrow && 'lg:grid-cols-12 lg:items-end lg:gap-[var(--grid-gap)]')}>
          <div className={cx(!narrow && 'lg:col-span-8')}>
            <h1 className="font-display text-headline">{title}</h1>
            {note && <p className="mt-4 text-caption text-ink-faint">{note}</p>}
          </div>
          {lead && (
            <p className={cx('text-body text-ink-muted', !narrow && 'lg:col-span-4 lg:pb-1')}>{lead}</p>
          )}
        </div>

        {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
      </Container>
    </Section>
  )
}
