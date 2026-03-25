import React, { useEffect } from 'react'
import { Hero, About, Experience, Projects, Skills, Contact, Sidebar, ParticlesBackground } from './components'

export default function App() {
  useEffect(() => {
    const onCopy = (e: ClipboardEvent) => {
      e.preventDefault()
    }
    const onContext = (e: MouseEvent) => {
      e.preventDefault()
    }

    const handleWindowMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 100
      const y = (event.clientY / window.innerHeight) * 100

      const root = document.documentElement
      root.style.setProperty('--bgx', `${x.toFixed(2)}%`)
      root.style.setProperty('--bgy', `${y.toFixed(2)}%`)
      root.style.setProperty('--cx', `${x.toFixed(2)}%`)
      root.style.setProperty('--cy', `${y.toFixed(2)}%`)
    }

    document.addEventListener('copy', onCopy)
    document.addEventListener('contextmenu', onContext)
    window.addEventListener('mousemove', handleWindowMouseMove)

    return () => {
      document.removeEventListener('copy', onCopy)
      document.removeEventListener('contextmenu', onContext)
      window.removeEventListener('mousemove', handleWindowMouseMove)
    }
  }, [])

  return (
    <div className="app-root layout-grid no-copy">
      <ParticlesBackground />
      <Sidebar />
      <div className="content">
        <Hero />
        <main>
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </div>
  )
}
