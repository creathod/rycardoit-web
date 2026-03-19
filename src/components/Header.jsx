import { useState, useEffect, useRef } from 'react'
import { MessageCircle } from 'lucide-react'

export default function Header({ whatsappUrl }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (y > 300) {
        setHidden(y > lastY.current)
      } else {
        setHidden(false)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`header-pill ${scrolled ? 'scrolled' : ''} ${hidden ? 'hidden' : ''}`}
    >
      <div className="flex items-center gap-1 md:gap-4">
        <button
          onClick={() => scrollTo('hero')}
          className="px-3 py-2 rounded-2xl hover:bg-negro/5 transition-colors"
        >
          <img src="/logo-dark.png" alt="Rycardoit" className="h-5 w-auto" />
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {[
            { label: 'Servicios', id: 'solucion' },
            { label: 'Proceso', id: 'proceso' },
            { label: 'Garantía', id: 'garantia' },
            { label: 'Contacto', id: 'cta-final' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium px-3 py-2 rounded-2xl hover:bg-negro/5 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary !py-2 !px-4 !text-xs ml-2"
        >
          <MessageCircle size={14} />
          <span className="hidden sm:inline">Hablemos</span>
        </a>
      </div>
    </header>
  )
}
