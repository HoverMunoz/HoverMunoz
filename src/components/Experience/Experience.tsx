import React from 'react'
import { motion } from 'framer-motion'
import { getExperienceData } from '../../controllers/PortfolioController'

export default function Experience(){
  const items = getExperienceData()
  return (
    <section id="experience" className="card">
      <div className="section-title"><h3>Experiencia</h3></div>
      {items.length === 0 && <p style={{color: 'var(--text-muted)'}}>No hay experiencia cargada aún.</p>}
      <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        {items.map((e:any, idx:number)=>(
          <motion.div 
            key={idx} 
            className="experience-item"
            initial={{opacity: 0, x: -16}}
            animate={{opacity: 1, x: 0}}
            transition={{duration: 0.3, delay: idx * 0.1}}
          >
            <div style={{display:'flex', justifyContent:'space-between', alignItems: 'start', gap: 12, marginBottom: 6}}>
              <h4>{e.title}</h4>
              <span style={{color: 'var(--text-muted)', fontSize: '0.85rem', whiteSpace: 'nowrap'}}>{e.period}</span>
            </div>
            <div className="company">🏢 {e.company}</div>
            <p>{e.summary}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
