export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="section-dark rounded-t-[3rem]">
      <div className="section-container !pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <p className="font-mono text-sm font-bold tracking-widest uppercase mb-2">Rycardoit</p>
            <p className="font-drama italic text-xl text-white/80">Web Now</p>
            <p className="text-white/40 text-sm mt-3 leading-relaxed">
              Diseño web profesional en Popayán basado en investigación real de tu público.
            </p>
          </div>

          {/* Quick nav */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">Navegación</p>
            <div className="space-y-2">
              {['Servicios', 'Proceso', 'Garantía', 'Contacto'].map((label) => (
                <button
                  key={label}
                  onClick={() => document.getElementById(
                    label === 'Servicios' ? 'solucion' :
                    label === 'Proceso' ? 'proceso' :
                    label === 'Garantía' ? 'garantia' : 'cta-final'
                  )?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-sm text-white/60 hover:text-white transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">Contacto</p>
            <p className="text-sm text-white/60 mb-1">Popayán, Cauca · Colombia</p>
            <p className="text-sm text-white/60 mb-3">WhatsApp disponible</p>
            <div className="flex items-center gap-2">
              <span className="status-dot" />
              <span className="font-mono text-xs text-white/40">Sistema operativo</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {currentYear} Rycardoit | Web Now. Todos los derechos reservados.
          </p>
          <p className="font-mono text-[10px] text-white/20 uppercase tracking-wider">
            Hecho con método, no con plantillas
          </p>
        </div>
      </div>
    </footer>
  )
}
