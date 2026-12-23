export default function Masthead({ t, tr, lang, setLang }) {
  return (
    <header>
      <div className="mast">
        <div className="l">Vol. 2027 · Tlaxcala, MX</div>
        <div className="c">Brian Romero</div>
        <div className="r">
          <nav aria-label={tr('Secciones', 'Sections')}>
            <a href="#work">{t.nav.projects}</a>
            <a href="#path">{tr('Trayectoria', 'Background')}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <span className="lang" role="group" aria-label={tr('Idioma', 'Language')}>
            <button type="button" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
            {' / '}
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </span>
        </div>
      </div>
      <div className="sub-mast">
        <span>{tr('Portafolio de Brian Romero', "Brian Romero's portfolio")}</span>
        <span>{tr('Desarrollo web, móvil y nube', 'Web, mobile and cloud development')}</span>
        <span>github.com/dev-brian</span>
      </div>
    </header>
  )
}
