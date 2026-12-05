/** Endless service ticker on a navy band. The list is rendered twice for a seamless loop. */
export default function Ticker({ items, mark }) {
  const list = (hidden) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <span>{t}</span>
          <img src={mark} alt="" />
        </li>
      ))}
    </ul>
  )
  return (
    <section className="ticker" aria-label="Our services">
      <div className="ticker-track">
        {list(false)}
        {list(true)}
      </div>
    </section>
  )
}
