import SectionHeading from './SectionHeading.jsx'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function Contact({ t, links }) {
  return (
    <section id="contact">
      <SectionHeading n="04">{t.contactTitle}</SectionHeading>
      <div className="contact">
        <div />
        <div>
          <p className="big"><a href={links.email}>{links.emailText}</a></p>
          <p>{t.contactText}</p>
        </div>
        <ul>
          <li><a href={links.linkedin} {...ext}>LinkedIn <span>dev-brianoctavio ↗</span></a></li>
          <li><a href={links.github} {...ext}>GitHub <span>dev-brian ↗</span></a></li>
          <li><a href={links.cvEs} {...ext}>{t.cta.cvEs} <span>PDF ↗</span></a></li>
          <li><a href={links.cvEn} {...ext}>{t.cta.cvEn} <span>PDF ↗</span></a></li>
        </ul>
      </div>
    </section>
  )
}
