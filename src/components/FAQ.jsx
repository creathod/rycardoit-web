import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    q: '¿No tengo dinero para invertir en una página web?',
    a: 'Entendemos que los márgenes son ajustados. Pero una web no es un gasto decorativo: es una herramienta de venta, confianza y posicionamiento. Un ecosistema digital ordenado puede ayudarte a cerrar ventas que hoy se pierden por falta de información clara o presencia profesional.',
  },
  {
    q: '¿No sé de tecnología, me da miedo no entender nada?',
    a: 'No necesitas saber de tecnología. Explicamos el proceso en lenguaje simple y acompañamos con ejemplos. Las decisiones técnicas las tomamos nosotros, manteniéndote informado sin abrumarte.',
  },
  {
    q: '¿Ya tengo redes sociales, ¿para qué un sitio web?',
    a: 'Las redes son plataformas prestadas que cambian reglas y algoritmos cuando quieren. Tu sitio web es un activo propio: centraliza información, mejora la percepción de tu marca y sirve de base para Google Business Profile y campañas futuras.',
  },
  {
    q: '¿Me da miedo que no se vea como mi negocio?',
    a: 'Por eso existe nuestra Garantía de Coherencia y Ajuste: si la entrega final no refleja con claridad la identidad definida en la investigación, realizamos ajustes razonables dentro del alcance acordado. Tu negocio se verá como TU negocio.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.faq-item',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="faq" ref={sectionRef}>
      <div className="section-container max-w-3xl mx-auto">
        <div className="badge mb-6">
          <span className="font-mono">07</span>
          Preguntas frecuentes
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
          Sabemos que tienes{' '}
          <span className="font-drama italic">dudas.</span>
        </h2>

        <p className="text-lg text-[var(--color-gris)] mb-10 leading-relaxed">
          Estas son las preguntas que más nos hacen. Si la tuya no está aquí, escríbenos.
        </p>

        <div className="border-t border-[var(--color-borde)]">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item accordion-item">
              <button
                className="accordion-trigger"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                aria-expanded={openIdx === i}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 transition-transform duration-300 ${openIdx === i ? 'rotate-180' : ''}`}
                />
              </button>
              <div className={`accordion-content ${openIdx === i ? 'open' : ''}`}>
                <p className="pb-4 text-[var(--color-gris)] leading-relaxed pr-8">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
