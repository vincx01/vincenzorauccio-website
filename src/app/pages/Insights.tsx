import { motion, useReducedMotion } from 'motion/react'
import { useSearchParams } from 'react-router'

import {
  getArticleCategories,
  getArticles,
  getArticlesInCategory,
  getFeaturedArticle,
} from '../../data/articles'
import { localizedSite } from '../../i18n/content'
import { LocaleLink as Link, useLocale } from '../../i18n/core'
import { localizedPages } from '../../i18n/pages'
import { localizedUi } from '../../i18n/ui'
import { ArticleRow } from '../components/editorial/ArticleRow'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { Section } from '../components/layout/Section'
import { Media } from '../components/ui/Media'
import { TextLink } from '../components/ui/TextLink'
import { EASE_OUT } from '../lib/motion'
import { usePageMeta } from '../lib/meta'

/** Indice editoriale: articolo in evidenza, archivio e filtro per categoria. */
export function Insights() {
  const reduce = useReducedMotion()
  const { locale } = useLocale()
  const site = localizedSite(locale)
  const copy = localizedPages(locale).insights
  const common = localizedUi(locale).common
  const [params] = useSearchParams()
  const requested = (params.get('category') ?? '').toLowerCase()

  const articles = getArticles(locale)
  const articleCategories = getArticleCategories(locale)
  const featuredArticle = getFeaturedArticle(locale)
  const active = articleCategories.find((category) => category.slug === requested)

  const latest = requested
    ? active
      ? getArticlesInCategory(locale, active.slug)
      : []
    : articles.filter((article) => article.slug !== featuredArticle?.slug)

  usePageMeta({
    title: copy.meta.title,
    description: copy.meta.description,
    path: '/insights',
    locale,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: copy.schemaName,
      url: `${site.url}/${locale}/insights`,
      inLanguage: locale,
      description: copy.schemaDescription,
      author: { '@type': 'Person', name: site.name, url: `${site.url}/${locale}/` },
      blogPost: articles.map((article) => ({
        '@type': 'BlogPosting',
        headline: article.title,
        url: `${site.url}/${locale}/${article.slug}`,
        datePublished: article.publishedAt,
      })),
    },
  })

  return (
    <>
      <PageIntro
        index="05"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
        meta={[
          { label: copy.latest, value: `${articles.length} ${copy.plural}` },
          ...(articles[0] ? [{ label: copy.last, value: articles[0].displayDate }] : []),
        ]}
      />

      <Section spacing="none">
        <Container width="wide">
          <nav
            aria-label={copy.filterAria}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-line py-4"
          >
            <Link
              to="/insights"
              aria-current={!requested ? 'page' : undefined}
              className="link-quiet text-small"
            >
              {copy.all} <span className="text-caption text-ink-faint">{articles.length}</span>
            </Link>
            {articleCategories.map((category) => (
              <Link
                key={category.slug}
                to={`/insights?category=${category.slug}`}
                aria-current={active?.slug === category.slug ? 'page' : undefined}
                className="link-quiet text-small"
              >
                {category.name} <span className="text-caption text-ink-faint">{category.count}</span>
              </Link>
            ))}
          </nav>
        </Container>
      </Section>

      {!requested && featuredArticle && (
        <Section spacing="none" className="pt-10">
          <Container width="wide">
            <div className="flex items-baseline justify-between gap-4">
              <p className="eyebrow text-ink-muted">{copy.featured}</p>
              <p className="eyebrow text-ink-faint">{featuredArticle.displayDate}</p>
            </div>

            <article className="mt-5 grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:items-center lg:gap-[var(--grid-gap)]">
              {featuredArticle.image && (
                <div className="lg:col-span-7">
                  <Media
                    src={featuredArticle.image.src}
                    alt={featuredArticle.image.alt}
                    ratio="16/9"
                    priority
                    zoom
                  />
                </div>
              )}

              <div className={featuredArticle.image ? 'lg:col-span-5' : 'lg:col-span-9'}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="eyebrow text-ink-faint">
                    {featuredArticle.readingMinutes} {copy.readingTime}
                  </span>
                  <span aria-hidden="true" className="text-caption text-ink-faint">
                    ·
                  </span>
                  <span className="eyebrow text-ink-faint">{featuredArticle.categories[0]}</span>
                </div>

                <h2 className="mt-4 font-display text-title">
                  <Link
                    to={`/${featuredArticle.slug}`}
                    className="transition-colors duration-300 hover:text-accent-ink"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="mt-4 text-lead text-ink-muted">{featuredArticle.excerpt}</p>

                <div className="mt-7">
                  <TextLink to={`/${featuredArticle.slug}`}>{common.readArticle}</TextLink>
                </div>
              </div>
            </article>
          </Container>
        </Section>
      )}

      <Section spacing="none" className="pb-[var(--section-space-tight)] pt-16">
        <Container width="wide">
          <div>
            <div>
              <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <h2 className="eyebrow text-ink-muted">
                  {active ? `${copy.inCategory} ${active.name}` : copy.latest}
                </h2>
                <span className="text-caption text-ink-faint">
                  {latest.length} {latest.length === 1 ? copy.singular : copy.plural}
                </span>
              </div>

              <motion.div
                key={active?.slug ?? 'all'}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: EASE_OUT }}
              >
                {latest.length > 0 ? (
                  <ul className="mt-2 border-b border-line">
                    {latest.map((article) => (
                      <li key={article.slug}>
                        <ArticleRow article={article} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 text-body text-ink-muted">
                    {copy.noArticles}{' '}
                    <Link to="/insights" className="underline underline-offset-4">
                      {copy.viewAll}
                    </Link>
                    .
                  </p>
                )}
              </motion.div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
