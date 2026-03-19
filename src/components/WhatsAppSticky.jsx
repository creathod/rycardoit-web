import { MessageCircle } from 'lucide-react'

export default function WhatsAppSticky({ url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-sticky md:hidden"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} className="text-white" />
    </a>
  )
}
