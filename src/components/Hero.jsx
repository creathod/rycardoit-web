import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ whatsappUrl }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.hero-badge', { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.2 })
        .fromTo('.hero-line', { y: '110%' }, { y: '0%', duration: 1, stagger: 0.12 }, '-=0.3')
        .fromTo('.hero-subtitle', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.5')
        .fromTo('.hero-cta > *', { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15 }, '-=0.5')
        .fromTo('.hero-helper', { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')

      // Parallax on scroll
      gsap.to('.hero-grid', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 150,
        scale: 1.1,
        opacity: 0,
      })

      // Title parallax out
      gsap.to('.hero-text-block', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
        y: -80,
        opacity: 0,
      })

      // Floating badge
      gsap.to('.hero-badge', {
        y: -8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="min-h-[100dvh] flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-papel)] via-[var(--color-blanco)] to-[var(--color-papel)]" />

      {/* Decorative grid lines — animated */}
      <div className="hero-grid absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `
          linear-gradient(var(--color-negro) 1px, transparent 1px),
          linear-gradient(90deg, var(--color-negro) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px'
      }} />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--color-rojo)] opacity-[0.04] blur-[120px]" />

      <div className="hero-text-block section-container relative z-10 text-center max-w-4xl mx-auto">
        <div className="hero-badge badge mb-8 mx-auto">
          <span className="status-dot" />
          Popayán, Colombia — Disponible
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6 text-balance">
          <span className="split-line">
            <span className="hero-line split-line-inner">Si tu negocio no se ve{' '}<span className="font-drama italic text-[var(--color-rojo)]">profesional</span></span>
          </span>
          <span className="split-line">
            <span className="hero-line split-line-inner">en internet, para muchos clientes</span>
          </span>
          <span className="split-line">
            <span className="hero-line split-line-inner"><span className="font-drama italic">simplemente no existe.</span></span>
          </span>
        </h1>

        <p className="hero-subtitle text-lg md:text-xl text-[var(--color-gris)] max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
          Diseño sitios web y landing pages basados en investigación real de tu público, 
          y los conecto con tu Google Business Profile y redes para que tu negocio se vea 
          tan serio y confiable como lo es en la vida real.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-magnetic text-base"
          >
            Hablemos por WhatsApp
            <ArrowRight size={18} />
          </a>
          <button
            onClick={() => document.getElementById('proceso')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            Ver cómo funciona
          </button>
        </div>

        <p className="hero-helper font-mono text-xs text-[var(--color-gris)] mt-6 tracking-wider uppercase">
          Sin compromiso · Sin letra pequeña
        </p>
      </div>
    </section>
  )
}
