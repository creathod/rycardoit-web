import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Code2, Heart } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Photo reveal — clip path animation
      gsap.fromTo('.about-photo',
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Photo card slide up
      gsap.fromTo('.about-photo-card',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-photo', start: 'top 70%' },
        }
      )

      // Text content stagger
      gsap.fromTo('.about-text > *',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-text', start: 'top 80%' },
        }
      )

      // Photo parallax
      gsap.to('.about-photo-inner', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
        y: -40,
        scale: 1.05,
      })

      // Values slide in
      gsap.fromTo('.about-value',
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-values', start: 'top 90%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="sobre" ref={sectionRef} className="bg-[var(--color-blanco)] overflow-hidden">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="about-photo aspect-[4/5] rounded-[2.5rem] bg-[var(--color-negro)] overflow-hidden relative">
              <img
                src="/rycardo.jpg"
                alt="Rycardo - Diseñador Web en Popayán"
                className="about-photo-inner w-full h-full object-cover object-top opacity-90 hover:opacity-100 transition-opacity duration-500"
                loading="lazy"
              />
              <div className="about-photo-card absolute bottom-6 left-6 right-6">
                <div className="card-dark !rounded-2xl !p-4 backdrop-blur-md !bg-black/70">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={14} className="text-[var(--color-rojo)]" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">Popayán, Colombia</span>
                  </div>
                  <p className="text-sm font-medium text-white/90">Diseñador web & estratega digital</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="about-text">
            <div className="badge mb-6">
              <span className="font-mono">08</span>
              Quién está detrás
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Soy Rycardo.{' '}
              <span className="font-drama italic">Y esto es personal.</span>
            </h2>

            <div className="space-y-4 text-[var(--color-gris)] leading-relaxed">
              <p>
                Creo que muchos negocios en Popayán son mejor de lo que internet muestra. 
                Tienen esfuerzo, calidad y compromiso real, pero su presencia digital no 
                lo refleja.
              </p>
              <p>
                Mi trabajo es cerrar esa brecha: investigar tu negocio con método, 
                construir un mensaje que conecte con tu público real, y crear un 
                ecosistema digital donde todo se vea tan profesional como lo que 
                ofreces en la vida real.
              </p>
              <p>
                No prometo viralidad ni resultados mágicos. Prometo coherencia, 
                profesionalismo y una presencia digital que por fin se parezca 
                a tu negocio.
              </p>
            </div>

            <div className="about-values flex items-center gap-6 mt-8">
              <div className="about-value flex items-center gap-2 text-sm">
                <Code2 size={16} className="text-[var(--color-rojo)]" />
                <span className="font-medium">Diseño con método</span>
              </div>
              <div className="about-value flex items-center gap-2 text-sm">
                <Heart size={16} className="text-[var(--color-rojo)]" />
                <span className="font-medium">Honestidad ante todo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
