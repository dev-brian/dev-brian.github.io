export default function SectionHeading({ n, children }) {
  return (
    <div className="sec-h">
      <div className="n" aria-hidden="true">{n}</div>
      <h2>{children}</h2>
    </div>
  )
}
