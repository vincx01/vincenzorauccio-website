import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'

import { localizedSite } from '../../../i18n/content'
import { useLocale } from '../../../i18n/core'
import { localizedPages } from '../../../i18n/pages'
import { localizedUi } from '../../../i18n/ui'
import { EASE_OUT } from '../../lib/motion'
import { NameV } from '../brand/NameMark'
import { Container } from '../layout/Container'
import { Section } from '../layout/Section'
import { Button } from '../ui/Button'

/**
 * Hero: the name is the identity and the first screen is the whole
 * composition. No illustration, no index, no facts — the name, the role, one
 * paragraph and two actions. Lines rise once on load; reduced motion renders
 * them in place.
 */
export function Hero() {
  const reduce = useReducedMotion()
  const { locale } = useLocale()
  const copy = localizedPages(locale).home
  const site = localizedSite(locale)
  const ui = localizedUi(locale).common
  const [first, ...rest] = site.name.split(' ')
  const firstTail = first.slice(1)
  const last = rest.join(' ')

  const rise = (delay: number) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1 } }
      : {
          initial: { y: '108%' },
          animate: { y: '0%' },
          transition: { duration: 1.05, delay, ease: EASE_OUT },
        }

  return (
    <Section spacing="none">
      <Container
        width="wide"
        className="flex min-h-[clamp(34rem,78svh,52rem)] flex-col justify-between pb-[clamp(1.5rem,3vw,2.5rem)] pt-[clamp(1.5rem,3vw,2.5rem)]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-4">
          <p className="eyebrow text-ink-muted">{copy.hero.eyebrow}</p>
          <p className="text-caption text-ink-faint">
            {copy.hero.facts[1].label} · {copy.hero.facts[1].value}
          </p>
        </div>

        <div className="grid gap-8 py-10 lg:grid-cols-12 lg:items-end lg:gap-[var(--grid-gap)]">
          <h1 className="lg:col-span-8">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden="true" className="block">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span {...rise(0)} className="display-name block">
                  <NameV />{firstTail}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span {...rise(0.08)} className="display-name block">
                  {last}
                </motion.span>
              </span>
            </span>
          </h1>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="border-t border-line pt-4 text-subtitle">{site.role}</p>
            <p className="mt-4 text-body text-ink-muted">{copy.hero.lead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button to="/about" arrow>
                {copy.hero.primary}
              </Button>
              <Button to="/contact" variant="secondary">
                {copy.hero.secondary}
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
          <a
            href="#ambiti"
            className="group inline-flex items-center gap-2 text-caption uppercase tracking-[0.16em] text-ink-faint transition-colors duration-300 hover:text-ink"
          >
            <ArrowDown
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            />
            {ui.scroll}
          </a>
          <p className="eyebrow hidden text-ink-faint sm:block">{site.domain}</p>
        </div>
      </Container>
    </Section>
  )
}
