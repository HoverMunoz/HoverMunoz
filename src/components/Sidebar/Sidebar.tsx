import React, { useEffect, useState } from 'react'

const sections = [
  { id: 'hero', label: 'Sobre mí' },
  { id: 'experience', label: 'Experiencia' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'contact', label: 'Contacto' }
]

export default function Sidebar(){
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const updateHash = (id: string) => {
      if (window.location.hash !== `#${id}`) {
        history.replaceState(null, '', `#${id}`)
      }
    }

    const onScroll = () => {
      const scrollPos = window.scrollY + 120

      if (window.innerHeight + window.pageYOffset >= document.body.scrollHeight - 20) {
        setActive('contact')
        updateHash('contact')
        return
      }

      const found = sections
        .map(s => ({ id: s.id, offset: document.getElementById(s.id)?.offsetTop || 0 }))
        .sort((a, b) => a.offset - b.offset)
        .reverse()
        .find(s => scrollPos >= s.offset)

      if (found && found.id !== active) {
        setActive(found.id)
        updateHash(found.id)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [active])

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id)
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <aside className="sidebar">
      <nav>
        <ul>
          {sections.map(s => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={active === s.id ? 'active' : ''}
                onClick={e => onNavClick(e, s.id)}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
