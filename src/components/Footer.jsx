export default function Footer({ t, tr }) {
  return (
    <footer>
      <span>{t.footer} · 2027</span>
      <span>{tr('Hecho con React y Vite', 'Built with React and Vite')}</span>
    </footer>
  )
}
