import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Microscope, Heart, Puzzle, Eye, HandHelping, Shield } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const diffs = [
  { icon: Microscope, title: 'Investigación antes del diseño', desc: 'No diseñamos sin entender tu negocio y tu público. Primero investigamos, luego construimos.', tag: 'Estratégico' },
  { icon: Heart, title: 'PUV basada en tu público real', desc: 'Tu misión y propuesta de valor son piezas creadas con base en dolores y aspiraciones reales, no frases genéricas.', tag: 'Estratégico' },
  { icon: Puzzle, title: 'Ecosistema, no pieza suelta', desc: 'Web, Google Business Profile y redes se refuerzan entre sí en coherencia visual y de mensaje.', tag: 'Estratégico' },
  { icon: Eye, title: 'Honestidad sin humo', desc: 'Comunicamos con claridad lo que sí podemos garantizar: coherencia, profesionalismo y presencia digital mejor pensada.', tag: 'Emocional' },
  { icon: HandHelping, title: 'Acompañamiento y claridad', desc: 'Explicamos paso a paso qué hacemos y por qué. Reducimos el miedo del cliente que "no entiende de tecnología".', tag: 'Emocional' },
  { icon: Shield, title: 'Enfoque en confianza', desc: 'Todo el diseño está orientado a transmitir confianza: mostrar quién está detrás, qué hace y por qué se le puede creer.', tag: 'Emocional' },
]

export default function Differentials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.fromTo('.diff-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Cards with 3D tilt entrance
      gsap.fromTo('.diff-card',
        { y: 80, opacity: 0, scale: 0.9, rotateY: -8 },
        { y: 0, opacity: 1, scale: 1, rotateY: 0, duration: 0.8,
          stagger: { each: 0.1, from: 'start' }, ease: 'power3.out',
          scrollTrigger: { trigger: '.diff-grid', start: 'top 85%' },
        }
      )

      // Icon bounce entrance
      gsap.fromTo('.diff-icon',
        { scale: 0 },
        { scale: 1, duration: 0.4, stagger: 0.1, delay: 0.5, ease: 'back.out(3)',
          scrollTrigger: { trigger: '.diff-grid', start: 'top 85%' },
        }
      )

      // Parallax subtle on the whole grid
      gsap.to('.diff-grid', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 3,
        },
        y: -30,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="diferenciales" ref={sectionRef} className="relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-64 h-64 rounded-full bg-[var(--color-rojo)] opacity-[0.03] blur-[100px]" />

      <div className="section-container relative z-10">
        <div className="diff-title">
          <div className="badge mb-6">
            <span className="font-mono">04</span>
            Por qué Rycardoit
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl leading-tight">
            No somos «otra agencia».{' '}
            <span className="font-drama italic text-[var(--color-rojo)]">Esto es diferente.</span>
          </h2>

          <p className="text-lg text-[var(--color-gris)] max-w-2xl mb-12 leading-relaxed">
            Cada diferencial nace de una filosofía: tu presencia digital debe reflejar 
            la calidad real de tu negocio.
          </p>
        </div>

        <div className="diff-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" style={{ perspective: '1200px' }}>
          {diffs.map((d, i) => (
            <div key={i} className="diff-card card group cursor-default">
              <div className="flex items-center justify-between mb-4">
                <div className="diff-icon w-12 h-12 rounded-2xl icon-bg-rojo icon-bg-rojo-hover flex items-center justify-center transition-colors duration-300">
                  <d.icon size={22} className="text-[var(--color-rojo)] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-gris)]">{d.tag}</span>
              </div>
              <h3 className="text-lg font-bold mb-2">{d.title}</h3>
              <p className="text-sm text-[var(--color-gris)] leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
