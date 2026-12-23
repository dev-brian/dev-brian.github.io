import SectionHeading from './SectionHeading.jsx'

export default function Background({ t, tr }) {
  return (
    <section id="path">
      <SectionHeading n="02">{t.expTitle}</SectionHeading>
      <div className="cv-grid">
        <div />
        <ul className="tl">
          {t.timeline.map(([when, title, detail]) => (
            <li key={title}>
              <div className="w">{when}</div>
              <b>{title}</b>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
        <div className="certs">
          <h4>{tr('Certificaciones', 'Certifications')}</h4>
          {t.certs.map((c) => (
            <p key={c}>{c}</p>
          ))}
          <h4 className="gap">{tr('Datos', 'Facts')}</h4>
          {t.facts.map(([k, v]) => (
            <p key={k}>
              <b>{k}:</b> {v}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
