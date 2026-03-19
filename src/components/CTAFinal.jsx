import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, MessageCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function CTAFinal({ whatsappUrl }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title line reveal
      gsap.fromTo('.cta-title-line', 
        { y: '110%' }, 
        {
          y: '0%',
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Subtitle
      gsap.fromTo('.cta-subtitle',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )

      // Button scale + bounce
      gsap.fromTo('.cta-btn',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(2)',
          scrollTrigger: { trigger: '.cta-btn', start: 'top 90%' },
        }
      )

      // Stats stagger
      gsap.fromTo('.stat-item',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.stats-grid', start: 'top 90%' },
        }
      )

      // Decorative glow parallax
      gsap.to('.cta-glow', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
        y: -60,
        scale: 1.4,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="cta-final" ref={sectionRef} className="relative overflow-hidden">
      <div className="cta-glow absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[var(--color-rojo)] opacity-[0.04] blur-[120px]" />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="badge mb-6 mx-auto">
            <span className="font-mono">09</span>
            Da el primer paso
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="split-line">
              <span className="cta-title-line split-line-inner">Tu negocio merece</span>
            </span>
            <span className="split-line">
              <span className="cta-title-line split-line-inner">
                <span className="font-drama italic text-[var(--color-rojo)]">verse como se siente.</span>
              </span>
            </span>
          </h2>

          <p className="cta-subtitle text-lg text-[var(--color-gris)] max-w-xl mx-auto mb-10 leading-relaxed">
            Escríbeme por WhatsApp y te cuento cómo funciona. Sin presión, sin compromiso. 
            Solo una conversación honesta sobre tu negocio y cómo mejorarlo.
          </p>

          <div className="cta-btn flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-magnetic text-base !py-4 !px-8"
            >
              <MessageCircle size={20} />
              Escríbeme y armemos tu Brief
              <ArrowRight size={18} />
            </a>
          </div>

          <p className="font-mono text-xs text-[var(--color-gris)] tracking-wider uppercase">
            Respondo en menos de 24 horas · Sin compromiso · Sin letra pequeña
          </p>

          <div className="stats-grid mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto">
            {[
              { num: '100%', label: 'Investigación real' },
              { num: '0%', label: 'Humo o promesas vacías' },
              { num: '∞', label: 'Honestidad' },
            ].map((stat, i) => (
              <div key={i} className="stat-item text-center">
                <p className="text-2xl md:text-3xl font-bold font-drama italic text-[var(--color-rojo)] counter-value">{stat.num}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-gris)] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
