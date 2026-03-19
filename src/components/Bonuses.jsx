import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ClipboardList, Target, MapPin, Share2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const bonuses = [
  {
    icon: ClipboardList,
    title: 'Brief estratégico',
    desc: 'Ordena tus ideas, entiende mejor tu negocio y descubre puntos fuertes y débiles que nunca habías puesto en palabras.',
    microcopy: 'Tu "radiografía de negocio"',
  },
  {
    icon: Target,
    title: 'Misión, Visión y PUV',
    desc: 'Te ayudamos a verbalizar lo que llevas años haciendo pero nunca habías explicado con claridad. Un relato coherente para todo.',
    microcopy: 'Palabras que venden por ti',
  },
  {
    icon: MapPin,
    title: 'Google Business Profile',
    desc: 'Tu negocio aparece más fácilmente cuando buscan en Google. Fotos, descripción, categorías, horarios y reseñas coherentes.',
    microcopy: 'Que te encuentren primero',
  },
  {
    icon: Share2,
    title: 'Alineación de redes',
    desc: 'Biografía, descripción y enfoque de contenido ordenados. Tus redes dejan de ser un "collage" y pasan a reforzar tu marca.',
    microcopy: 'Coherencia en todos los canales',
  },
]

export default function Bonuses() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.fromTo('.bonuses-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Cards alternate from left/right
      document.querySelectorAll('.bonus-card').forEach((card, i) => {
        gsap.fromTo(card,
          { x: i % 2 === 0 ? -60 : 60, y: 40, opacity: 0, scale: 0.95 },
          { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 90%' },
          }
        )
      })

      // Included tags pop
      gsap.fromTo('.bonus-tag',
        { scale: 0 },
        { scale: 1, duration: 0.4, stagger: 0.15, delay: 0.6, ease: 'back.out(3)',
          scrollTrigger: { trigger: '.bonuses-grid', start: 'top 85%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="bonos" ref={sectionRef} className="bg-[var(--color-blanco)]">
      <div className="section-container">
        <div className="bonuses-title">
          <div className="badge mb-6">
            <span className="font-mono">05</span>
            Incluido en tu proyecto
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl leading-tight">
            No solo una página web.{' '}
            <span className="font-drama italic">Un ecosistema completo.</span>
          </h2>

          <p className="text-lg text-[var(--color-gris)] max-w-2xl mb-12 leading-relaxed">
            Cada componente forma parte de un sistema de "Presencia Digital con intención". 
            Todo incluido en tu proyecto, sin costos extras ocultos.
          </p>
        </div>

        <div className="bonuses-grid grid grid-cols-1 md:grid-cols-2 gap-5">
          {bonuses.map((b, i) => (
            <div key={i} className="bonus-card card relative overflow-hidden group cursor-default">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[rgba(230,59,46,0.04)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />

              <div className="absolute top-4 right-4">
                <span className="bonus-tag font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full tag-rojo font-bold inline-block">
                  Incluido
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[var(--color-negro)] flex items-center justify-center mb-4 relative z-10">
                <b.icon size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 relative z-10">{b.title}</h3>
              <p className="text-[var(--color-gris)] leading-relaxed mb-3 relative z-10">{b.desc}</p>
              <p className="font-mono text-xs text-[var(--color-rojo)] uppercase tracking-wider relative z-10">{b.microcopy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
