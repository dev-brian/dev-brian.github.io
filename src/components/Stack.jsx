import SectionHeading from './SectionHeading.jsx'

export default function Stack({ t }) {
  return (
    <section id="stack">
      <SectionHeading n="03">{t.skillsTitle}</SectionHeading>
      <div className="stack">
        {t.skills.map(([group, items]) => (
          <div key={group}>
            <span />
            <b>{group}</b>
            <span>{items}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
