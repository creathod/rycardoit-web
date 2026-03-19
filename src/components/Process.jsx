import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { num: '1', title: 'Agendar', desc: 'Escríbeme por WhatsApp o deja tus datos. Conversamos sobre tu negocio y tus necesidades.' },
  { num: '2', title: 'Investigar', desc: 'Construyo el Brief de tu negocio: público, problemas, deseos, objeciones, diferenciales y garantías.' },
  { num: '3', title: 'Construir', desc: 'Diseño tu web/landing, optimizo Google Business Profile y alineo tus redes. Todo cuenta la misma historia.' },
]

export default function Process() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.fromTo('.process-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Steps from left with scale
      gsap.fromTo('.process-step',
        { x: -80, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.process-steps', start: 'top 85%' },
        }
      )

      // Numbers scale pop
      gsap.fromTo('.process-num',
        { scale: 0 },
        { scale: 1, duration: 0.5, stagger: 0.2, ease: 'back.out(2.5)',
          scrollTrigger: { trigger: '.process-steps', start: 'top 85%' },
        }
      )

      // Result card
      gsap.fromTo('.process-result',
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.process-result', start: 'top 90%' },
        }
      )

      // Connecting line draw
      gsap.fromTo('.process-line',
        { scaleY: 0 },
        { scaleY: 1, duration: 1.2, ease: 'power2.out', transformOrigin: 'top',
          scrollTrigger: { trigger: '.process-steps', start: 'top 85%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="proceso" ref={sectionRef} className="bg-[var(--color-blanco)]">
      <div className="section-container">
        <div className="process-title">
          <div className="badge mb-6">
            <span className="font-mono">03</span>
            El proceso
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl leading-tight">
            Tres pasos.{' '}
            <span className="font-drama italic">Sin misterio.</span>
          </h2>

          <p className="text-lg text-[var(--color-gris)] max-w-2xl mb-14 leading-relaxed">
            Cada paso tiene un porqué. No hay improvisación, solo un proceso claro que te da 
            control y tranquilidad sobre tu inversión.
          </p>
        </div>

        <div className="process-steps space-y-6 max-w-2xl relative">
          {/* Vertical connecting line */}
          <div className="process-line absolute left-8 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[var(--color-negro)] via-[var(--color-rojo)] to-[var(--color-negro)] opacity-20 hidden md:block" />

          {steps.map((step, i) => (
            <div key={i} className="process-step flex gap-6 items-start relative">
              <div className="process-num w-16 h-16 rounded-2xl bg-[var(--color-negro)] text-white flex items-center justify-center shrink-0 relative z-10">
                <span className="font-drama italic text-3xl">{step.num}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-[var(--color-gris)] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="process-result mt-12 p-6 rounded-[2rem] bg-[var(--color-papel)] border border-[var(--color-borde)]">
          <p className="font-mono text-xs text-[var(--color-gris)] uppercase tracking-wider mb-2">RESULTADO</p>
          <p className="text-lg font-medium">
            Un ecosistema digital donde web, Google Business Profile y redes se refuerzan entre sí, 
            aumentando la percepción de seriedad y profesionalismo de tu negocio.
          </p>
        </div>
      </div>
    </section>
  )
}
