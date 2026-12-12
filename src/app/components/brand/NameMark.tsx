import { cx } from '../../lib/cx'

/**
 * Il nome con una sola correzione ottica: dopo la "V" c'è un piccolo spazio,
 * così il punto della "i" non tocca la punta della lettera. Lo spazio è definito
 * in `styles.css` in em, quindi scala con la dimensione del testo e resta
 * identico nell'header, nel nome grande e nel footer.
 *
 * Il testo resta continuo per la lettura assistita: la "V" è solo avvolta in
 * uno span, nessuno spazio viene aggiunto al contenuto.
 */
export function NameV() {
  return <span className="name-mark__v">V</span>
}

export function NameMark({ name, className }: { name: string; className?: string }) {
  const [first, ...rest] = name.split(' ')
  const tail = `${first.slice(1)}${rest.length > 0 ? ` ${rest.join(' ')}` : ''}`

  return (
    <span className={cx('name-mark', className)}>
      <NameV />{tail}
    </span>
  )
}
