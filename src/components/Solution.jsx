import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, MessageSquareText, Layers } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const levels = [
  {
    icon: Search,
    num: '01',
    title: 'Investigación y claridad',
    desc: 'Brief detallado para entender tu negocio, tu oferta y tu público. Investigación sobre problemas, deseos, objeciones y oportunidades reales.',
  },
  {
    icon: MessageSquareText,
    num: '02',
    title: 'Definición del mensaje',
    desc: 'Construimos tu Misión, Visión y Propuesta Única de Valor basada en lo que realmente importa a tu público. Mensajes que hacen que tu cliente diga: "eso es justo lo que me pasa".',
  },
  {
    icon: Layers,
    num: '03',
    title: 'Ecosistema digital',
    desc: 'Creación de sitio web o landing page alineada con la estrategia. Optimización de Google Business Profile y alineación de redes para que todo cuente la misma historia.',
  },
]

export default function Solution() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.fromTo('.solution-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Cards with scale + stagger
      gsap.fromTo('.solution-card',
        { y: 80, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.solution-grid', start: 'top 85%' },
        }
      )

      // Icon scale pop
      gsap.fromTo('.solution-icon',
        { scale: 0 },
        { scale: 1, duration: 0.5, stagger: 0.2, delay: 0.4, ease: 'back.out(2)',
          scrollTrigger: { trigger: '.solution-grid', start: 'top 85%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="solucion" ref={sectionRef}>
      <div className="section-container">
        <div className="badge mb-6">
          <span className="font-mono">02</span>
          La solución
        </div>

        <div className="solution-title">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl leading-tight">
            Traducimos tu negocio en una presencia digital{' '}
            <span className="font-drama italic text-[var(--color-rojo)]">clara y coherente.</span>
          </h2>

          <p className="text-lg text-[var(--color-gris)] max-w-2xl mb-12 leading-relaxed">
            No armamos páginas por plantilla. Primero investigamos, luego definimos la estrategia 
            y solo después construimos tu ecosistema digital.
          </p>
        </div>

        <div className="solution-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {levels.map((level, i) => (
            <div key={i} className="solution-card card group cursor-default">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-[var(--color-rojo)] font-bold">{level.num}</span>
                <div className="solution-icon w-10 h-10 rounded-xl icon-bg-rojo icon-bg-rojo-hover flex items-center justify-center transition-colors duration-300">
                  <level.icon size={20} className="text-[var(--color-rojo)] group-hover:text-white transition-colors duration-300" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{level.title}</h3>
              <p className="text-[var(--color-gris)] leading-relaxed text-sm">{level.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
