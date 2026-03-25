import React, { useCallback } from 'react'
import { loadFull } from 'tsparticles'
import Particles from 'react-tsparticles'
import type { Engine } from 'tsparticles-engine'

export default function ParticlesBackground(){
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine)
  }, [])

  return (
    <div className="particles-wrap" aria-hidden>
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: true },
          particles: {
            number: { value: 150, density: { enable: true, area: 950 } },
            color: { value: ['#00e5ff', '#13ec9d', '#89f7fa', '#ff00d9', '#ffffff'] },
            shape: { type: 'circle' },
            opacity: { value: 1, anim: { enable: true, speed: 2, opacity_min: 0.7, sync: false } },
            size: { value: { min: 2, max: 6 }, anim: { enable: true, speed: 4, size_min: 1.5, sync: false } },
            links: { enable: true, distance: 130, color: '#00e5ff', opacity: 0.8, width: 2 },
            move: {
              enable: true,
              speed: { min: 0.4, max: 1.2 },
              direction: 'none',
              random: true,
              straight: false,
              outModes: 'out',
              attract: {
                enable: true,
                rotate: {
                  x: 800,
                  y: 1600
                }
              }
            }
          },
          interactivity: {
            detectsOn: 'canvas',
            events: {
              onHover: {
                enable: true,
                mode: ['grab', 'bubble'],
                parallax: {
                  enable: true,
                  force: 60,
                  smooth: 10
                }
              },
              onClick: {
                enable: true,
                mode: 'repulse'
              },
              resize: true
            },
            modes: {
              grab: {
                distance: 250,
                links: {
                  opacity: 1,
                  color: '#00e5ff',
                  consent: false
                }
              },
              bubble: {
                distance: 160,
                size: 12,
                duration: 0.2,
                opacity: 1,
                speed: 4
              },
              repulse: {
                distance: 200,
                duration: 0.15,
                speed: 2,
                factor: 150,
                maxSpeed: 100
              }
            }
          },
          retina_detect: true,
          background: {
            color: 'transparent'
          },
          detectRetina: true
        }}
      />
    </div>
  )
}
