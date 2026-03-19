import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SearchX, ImageOff, Globe, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const problems = [
  {
    icon: SearchX,
    text: 'No apareces cuando un posible cliente busca tu tipo de negocio en Google.',
  },
  {
    icon: ImageOff,
    text: 'Tu información online es pobre: sin fotos profesionales, sin descripción clara, sin reseñas.',
  },
  {
    icon: Globe,
    text: 'No tienes sitio web propio o el que tienes es viejo, genérico y no transmite tu propuesta de valor.',
  },
  {
    icon: Users,
    text: 'Dependes solo del voz a voz y publicaciones improvisadas en redes, lo que limita tu crecimiento.',
  },
]

export default function Problem() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo('.problem-title-line',
        { y: '100%' },
        {
          y: '0%',
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Subtitle fade
      gsap.fromTo('.problem-subtitle',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Cards stagger with rotation
      gsap.fromTo('.problem-card',
        { y: 60, opacity: 0, rotateX: 15 },
        {
          y: 0, opacity: 1, rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.problem-grid', start: 'top 85%' },
        }
      )

      // Parallax background
      gsap.to('.problem-bg-glow', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
        y: -100,
        scale: 1.3,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="problema" ref={sectionRef} className="section-dark relative overflow-hidden">
      {/* Background glow */}
      <div className="problem-bg-glow absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[var(--color-rojo)] opacity-[0.03] blur-[150px]" />

      <div className="section-container relative z-10">
        <div className="badge mb-6 border-white/20 text-white/50">
          <span className="font-mono">01</span>
          El problema
        </div>

        <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl leading-tight">
          <span className="split-line">
            <span className="problem-title-line split-line-inner">Muchos negocios existen físicamente, pero</span>
          </span>
          <span className="split-line">
            <span className="problem-title-line split-line-inner">
              <span className="font-drama italic text-[var(--color-rojo)]">no existen bien</span> en internet.
            </span>
          </span>
        </h2>

        <p className="problem-subtitle text-lg text-white/60 max-w-2xl mb-12 leading-relaxed">
          Percibes que tu negocio es mejor de lo que se ve en internet. Lo que muestras no hace 
          justicia al esfuerzo ni a la calidad real que ofreces.
        </p>

        <div className="problem-grid grid grid-cols-1 md:grid-cols-2 gap-4" style={{ perspective: '1000px' }}>
          {problems.map((item, i) => (
            <div key={i} className="problem-card card-dark flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl icon-bg-rojo flex items-center justify-center shrink-0 mt-1">
                <item.icon size={20} className="text-[var(--color-rojo)]" />
              </div>
              <p className="text-white/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
