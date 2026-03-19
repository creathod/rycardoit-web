import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShieldCheck, ArrowRight, Lock, Crosshair } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Guarantee({ whatsappUrl }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Shield icon scale + rotate
      gsap.fromTo('.guarantee-icon',
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 1, ease: 'back.out(2)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Title
      gsap.fromTo('.guarantee-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.3, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )

      // Trust cards stagger
      gsap.fromTo('.trust-card',
        { y: 50, opacity: 0, scale: 0.85 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.trust-cards', start: 'top 90%' },
        }
      )

      // CTA pulse
      gsap.fromTo('.guarantee-cta',
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(2)',
          scrollTrigger: { trigger: '.guarantee-cta', start: 'top 90%' },
        }
      )

      // Background parallax
      gsap.to('.guarantee-glow', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
        y: -80,
        scale: 1.5,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="garantia" ref={sectionRef} className="section-dark relative overflow-hidden">
      <div className="guarantee-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--color-rojo)] opacity-[0.04] blur-[150px]" />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="guarantee-icon w-20 h-20 rounded-[2rem] icon-bg-rojo flex items-center justify-center mx-auto mb-8">
            <ShieldCheck size={40} className="text-[var(--color-rojo)]" />
          </div>

          <div className="badge mb-6 border-white/20 text-white/50 mx-auto">
            <span className="font-mono">06</span>
            Garantía
          </div>

          <div className="guarantee-title">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Garantía de{' '}
              <span className="font-drama italic text-[var(--color-rojo)]">Coherencia y Ajuste</span>
            </h2>

            <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-xl mx-auto">
              Si la entrega final no refleja con claridad la identidad y la propuesta de valor 
              definida en la investigación, realizamos ajustes razonables dentro del alcance acordado.
            </p>
          </div>

          <div className="trust-cards grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { Icon: ShieldCheck, label: 'Tranquilidad', desc: 'Sabes que no quedarás con una web que no te representa.' },
              { Icon: Lock, label: 'Seguridad', desc: 'Tu inversión está respaldada por un proceso, no por intuición.' },
              { Icon: Crosshair, label: 'Control', desc: 'Puedes opinar y ajustar para que el resultado se parezca a lo que sueñas.' },
            ].map((item, i) => (
              <div key={i} className="trust-card card-dark text-center">
                <div className="w-12 h-12 rounded-xl icon-bg-rojo flex items-center justify-center mx-auto mb-3">
                  <item.Icon size={24} className="text-[var(--color-rojo)]" />
                </div>
                <p className="font-bold text-sm mb-1">{item.label}</p>
                <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="guarantee-cta btn-primary btn-magnetic text-base mx-auto inline-flex"
          >
            Agenda sin riesgo
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
