import React from 'react'
import { motion } from 'framer-motion'
import { getProjectsData } from '../../controllers/PortfolioController'

export default function Projects(){
  const items = getProjectsData()
  return (
    <section id="projects" className="card">
      <div className="section-title"><h3>Proyectos</h3></div>
      {items.length === 0 && <p style={{color: 'var(--text-muted)'}}>No hay proyectos extraídos aún.</p>}
      <div className="projects-grid">
        {items.map((p:any, i:number)=> (
          <motion.div 
            key={i} 
            className="project-card"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: i * 0.1}}
          >
            <h4>{p.name || 'Proyecto'}</h4>
            <div className="tech">{p.tech || '—'}</div>
            <p>{p.summary || 'Sin descripción'}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
