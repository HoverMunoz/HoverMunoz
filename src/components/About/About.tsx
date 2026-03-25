import React from 'react'
import { motion } from 'framer-motion'
import { getSummary } from '../../controllers/PortfolioController'

export default function About(){
  const summary = getSummary ? getSummary() : undefined

  return (
    <motion.section id="about" className="card" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.45}}>
      <div className="section-title"><h3>Sobre mí</h3></div>
      <p style={{marginBottom: 24, fontSize: '1rem'}}>{summary || 'Resumen profesional extraído de la CV aparecerá aquí.'}</p>
    </motion.section>
  )
}
