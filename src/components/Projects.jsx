import SectionHeading from './SectionHeading.jsx'

// Proyectos que se cuentan como caso completo; el resto va en la lista corta.
const FEATURED = ['timetracker', 'greentech', 'moodle', 'pixoft']

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Case({ p, index, t, tr }) {
  const L = t.labels
  return (
    <article className="case" id={p.id}>
      <div className="no">
        {tr('Caso', 'Case')}
        <b>{String(index + 1).padStart(2, '0')}</b>
      </div>
      <div>
        <h3>
          {p.name}
          {p.badge && <span className="award">{p.badge}</span>}
        </h3>
        <div className="ctx">{p.ctx}</div>
        <div className="cols">
          <div>
            <h4>{L.problem}</h4>
            <p>{p.problem}</p>
          </div>
          <div>
            <h4>{L.solution}</h4>
            <p>{p.solution}</p>
          </div>
        </div>
        <p className="more">
          <b>{L.role}.</b> {p.role}
          {p.result && (
            <>
              {' '}
              <b>{L.result}.</b> {p.result}
            </>
          )}
        </p>
      </div>
      <dl className="side">
        <dt>Stack</dt>
        <dd>{p.stack.join(', ')}</dd>
        {p.repo && (
          <>
            <dt>{L.repo}</dt>
            <dd><a href={p.repo} {...ext}>{p.repo.replace('https://github.com/', '')} ↗</a></dd>
          </>
        )}
        {p.docs && (
          <>
            <dt>{L.docs}</dt>
            <dd><a href={p.docs} {...ext}>Google Docs ↗</a></dd>
          </>
        )}
        {p.private && (
          <>
            <dt>{L.repo}</dt>
            <dd>{L.private}</dd>
          </>
        )}
        <dt>Video</dt>
        <dd>{tr('video pronto', 'video soon')}</dd>
      </dl>
    </article>
  )
}

export default function Projects({ t, tr }) {
  const byId = Object.fromEntries(t.projects.map((p) => [p.id, p]))
  const others = t.projects.filter((p) => !FEATURED.includes(p.id))

  return (
    <section id="work">
      <SectionHeading n="01">{t.projectsTitle}</SectionHeading>
      {FEATURED.map((id, i) => (
        <Case key={id} p={byId[id]} index={i} t={t} tr={tr} />
      ))}
      <div className="index">
        <h4>{tr('Más proyectos', 'More projects')}</h4>
        <table>
          <tbody>
            {others.map((p) => (
              <tr key={p.id}>
                <td>{p.repo ? <a href={p.repo} {...ext}>{p.name}</a> : p.name}</td>
                <td>{p.solution}</td>
                <td className="m">{p.stack.slice(0, 3).join(' · ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
