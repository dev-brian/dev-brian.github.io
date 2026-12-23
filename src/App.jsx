import { useEffect, useState } from 'react'
import { CONTENT } from './data/content.js'
import Masthead from './components/Masthead.jsx'
import Cover from './components/Cover.jsx'
import Projects from './components/Projects.jsx'
import Background from './components/Background.jsx'
import Stack from './components/Stack.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const readLang = () => {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    // localStorage puede no estar disponible (modo privado)
  }
  return navigator.language?.startsWith('en') ? 'en' : 'es'
}

export default function App() {
  const [lang, setLang] = useState(readLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // sin persistencia, no pasa nada
    }
  }, [lang])

  const t = CONTENT[lang]
  const tr = (es, en) => (lang === 'es' ? es : en)

  return (
    <div className="wrap">
      <Masthead t={t} tr={tr} lang={lang} setLang={setLang} />
      <main>
        <Cover t={t} tr={tr} links={CONTENT.links} />
        <Projects t={t} tr={tr} />
        <Background t={t} tr={tr} />
        <Stack t={t} />
        <Contact t={t} links={CONTENT.links} />
      </main>
      <Footer t={t} tr={tr} />
    </div>
  )
}
