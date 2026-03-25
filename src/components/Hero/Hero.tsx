import React, { useState } from 'react'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import { getHeroData } from '../../controllers/PortfolioController'
import heroImage from '../../assets/WIN_20260126_10_20_41_Pro.png'

export default function Hero(){
  const [heroMouse, setHeroMouse] = useState({ x: 50, y: 50 })
  const { name, title, summary } = getHeroData()



  const handleHeroMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    const px = Math.min(90, Math.max(10, x))
    const py = Math.min(90, Math.max(10, y))

    setHeroMouse({ x: px, y: py })
    document.documentElement.style.setProperty('--bgx', `${(event.clientX / window.innerWidth * 100).toFixed(2)}%`)
    document.documentElement.style.setProperty('--bgy', `${(event.clientY / window.innerHeight * 100).toFixed(2)}%`)
  }

  const handleHeroMouseLeave = () => {
    setHeroMouse({ x: 50, y: 50 })
  }

  return (
    <header
      id="hero"
      className="hero"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      style={{
        '--herox': `${heroMouse.x}%`,
        '--heroy': `${heroMouse.y}%`
      } as React.CSSProperties}
    >
      <div className="hero-content">
        <div
          className="hero-image-wrapper"
          aria-label="Foto de perfil"
        >
          <img src={heroImage} alt="Foto de perfil" className="hero-image" />
        </div>

        <div>
          <div className="title">{name}</div>
          <div className="subtitle">{title || 'Desarrollador Fullstack · Frontend · Soporte · SQL'}</div>
          <p style={{marginTop: 20, fontSize: '1rem'}}>Apasionado por crear experiencias digitales fluidas y resolver problemas complejos con código limpio y eficiente.</p>
        </div>
      </div>

      <div style={{display:'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%'}}>
        <a className="download" href="/cv.pdf">📄 Descargar CV</a>
        <ThemeToggle />
      </div>
    </header>
  )
}
