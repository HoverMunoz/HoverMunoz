import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { getContactData } from '../../controllers/PortfolioController'

export default function Contact(){
  const contactRef = useRef<HTMLElement>(null)
  const targetCoords = useRef({ x: 50, y: 50 })
  const currentCoords = useRef({ x: 50, y: 50 })
  const frameRef = useRef<number | null>(null)

  const contact = getContactData()
  
  // Formatear teléfono para WhatsApp (remover espacios)
  const phoneForWhatsApp = contact.phone?.replace(/\s/g, '')
  
  const links = [
    {
      icon: '✉️',
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      accentColor: '--accent',
      gradientStart: 'rgba(0, 229, 255, 0.1)',
      gradientEnd: 'rgba(0, 229, 255, 0.05)',
      borderColor: 'rgba(0, 229, 255, 0.3)',
      hoverGlow: 'rgba(0, 229, 255, 0.2)'
    },
    {
      icon: '💬',
      label: 'WhatsApp',
      value: contact.phone,
      href: `https://wa.me/${phoneForWhatsApp}?text=Hola%20Hover%2C%20me%20gustaría%20contactarte`,
      accentColor: '--accent',
      gradientStart: 'rgba(16, 185, 129, 0.1)',
      gradientEnd: 'rgba(16, 185, 129, 0.05)',
      borderColor: 'rgba(16, 185, 129, 0.3)',
      hoverGlow: 'rgba(16, 185, 129, 0.2)',
      isExternal: true
    },
    {
      icon: '☎️',
      label: 'Teléfono',
      value: contact.phone,
      href: `tel:${contact.phone}`,
      accentColor: '--accent',
      gradientStart: 'rgba(251, 191, 36, 0.1)',
      gradientEnd: 'rgba(251, 191, 36, 0.05)',
      borderColor: 'rgba(251, 191, 36, 0.3)',
      hoverGlow: 'rgba(251, 191, 36, 0.2)'
    }
  ]

  const applyContactBackground = () => {
    const contactEl = contactRef.current
    if (!contactEl) return

    const easing = 0.14
    currentCoords.current.x += (targetCoords.current.x - currentCoords.current.x) * easing
    currentCoords.current.y += (targetCoords.current.y - currentCoords.current.y) * easing

    contactEl.style.setProperty('--cx', `${currentCoords.current.x.toFixed(2)}%`)
    contactEl.style.setProperty('--cy', `${currentCoords.current.y.toFixed(2)}%`)

    frameRef.current = requestAnimationFrame(applyContactBackground)
  }

  const startBackgroundLoop = () => {
    if (frameRef.current !== null) return
    frameRef.current = requestAnimationFrame(applyContactBackground)
  }

  const stopBackgroundLoop = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
  }

  const handleContactMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const contactEl = contactRef.current
    if (!contactEl) return

    const rect = contactEl.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100

    targetCoords.current.x = Math.min(85, Math.max(15, x))
    targetCoords.current.y = Math.min(85, Math.max(15, y))

    startBackgroundLoop()
  }

  const handleMouseLeave = () => {
    targetCoords.current = { x: 50, y: 50 }
  }

  useEffect(() => {
    const handleWindowMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 100
      const y = (event.clientY / window.innerHeight) * 100

      targetCoords.current.x = Math.min(85, Math.max(15, x))
      targetCoords.current.y = Math.min(85, Math.max(15, y))

      startBackgroundLoop()
    }

    window.addEventListener('mousemove', handleWindowMove)
    return () => {
      window.removeEventListener('mousemove', handleWindowMove)
      stopBackgroundLoop()
    }
  }, [])

  return (
    <section 
      id="contact" 
      ref={contactRef}
      className="card"
      onMouseMove={handleContactMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="section-title"><h3>Contacto</h3></div>
      <p style={{marginBottom: 32, color: 'var(--text-secondary)'}}>
        ¿Tienes un proyecto interesante o una propuesta? No dudes en contactarme directamente.
      </p>
      <div className="contact-grid">
        {links.map((link, idx) => (
          <motion.a 
            key={idx}
            href={link.href}
            target={link.isExternal ? '_blank' : undefined}
            rel={link.isExternal ? 'noopener noreferrer' : undefined}
            className="contact-link"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, delay: idx * 0.1}}
          >
            <div className="contact-icon">{link.icon}</div>
            <h4 style={{margin: '12px 0 8px 0', color: 'var(--accent)'}}>{link.label}</h4>
            <p style={{
              fontSize: '0.9rem', 
              margin: 0,
              color: 'var(--text-secondary)',
              wordBreak: 'break-word'
            }}>
              {link.value}
            </p>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
