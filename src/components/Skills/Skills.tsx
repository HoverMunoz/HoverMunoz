import React from 'react'
import { motion } from 'framer-motion'
import { getSkillsData } from '../../controllers/PortfolioController'

export default function Skills(){
  const items = getSkillsData()
  return (
    <section id="skills" className="card">
      <div className="section-title"><h3>Habilidades Técnicas</h3></div>
      {items.length === 0 && <p style={{color: 'var(--text-muted)'}}>No hay habilidades extraídas aún.</p>}
      <div className="skills-grid">
        {items.map((s:any, i:number)=> (
          <motion.div 
            key={i} 
            className="skill-pill"
            initial={{opacity: 0, scale: 0.8}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.3, delay: i * 0.05}}
          >
            {s}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
