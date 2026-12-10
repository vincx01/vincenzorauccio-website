import type { LegalSection, RichPart } from '../../../i18n/pages'
import { LocaleLink as Link } from '../../../i18n/core'

function Part({ part }: { part: RichPart }) {
  if (typeof part === 'string') return <>{part}</>
  if (part.to) {
    return (
      <Link to={part.to} className="underline underline-offset-4">
        {part.text}
      </Link>
    )
  }
  if (part.href) {
    return <a href={part.href}>{part.text}</a>
  }
  return <code>{part.text}</code>
}

/** Stable anchor for a legal section, shared by the body and the index. */
export function legalSectionId(index: number) {
  return `legal-${index}`
}

export function LegalBody({
  sections,
  id,
}: {
  sections: ReadonlyArray<LegalSection>
  id?: string
}) {
  return (
    <>
      {sections.map((section, index) => (
        <section key={section.heading || 'intro'} id={id ?? legalSectionId(index)}>
          {section.heading && <h2>{section.heading}</h2>}
          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>
              {paragraph.map((part, partIndex) => (
                <Part key={partIndex} part={part} />
              ))}
            </p>
          ))}
        </section>
      ))}
    </>
  )
}
