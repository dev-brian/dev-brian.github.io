export default function Cover({ t, tr, links }) {
  return (
    <section className="cover">
      <div className="kick">{t.role}</div>
      <h1>
        Brian<em>Romero</em>
      </h1>
      <div className="lede">
        <p>{t.pitch}</p>
        <p>{t.about[0]}</p>
      </div>
      <div className="status">
        <span className="stamp">{t.status}</span>
        <div className="links-inline">
          <a href={links.cvEs} target="_blank" rel="noopener noreferrer">{t.cta.cvEs} ↗</a>
          <a href={links.cvEn} target="_blank" rel="noopener noreferrer">{t.cta.cvEn} ↗</a>
          <a href={links.email}>{tr('Escríbeme', 'Email me')} ↗</a>
        </div>
      </div>
    </section>
  )
}
