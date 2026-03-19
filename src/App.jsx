import Header from './components/Header'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Process from './components/Process'
import Differentials from './components/Differentials'
import Bonuses from './components/Bonuses'
import Guarantee from './components/Guarantee'
import FAQ from './components/FAQ'
import About from './components/About'
import CTAFinal from './components/CTAFinal'
import Footer from './components/Footer'
import WhatsAppSticky from './components/WhatsAppSticky'

const WHATSAPP_URL = 'https://wa.me/573152358403?text=Hola%20Rycardo%2C%20quiero%20información%20sobre%20el%20servicio%20de%20diseño%20web'

function App() {
  return (
    <>
      <Header whatsappUrl={WHATSAPP_URL} />
      <main>
        <Hero whatsappUrl={WHATSAPP_URL} />
        <Problem />
        <Solution />
        <Process />
        <Differentials />
        <Bonuses />
        <Guarantee whatsappUrl={WHATSAPP_URL} />
        <FAQ />
        <About />
        <CTAFinal whatsappUrl={WHATSAPP_URL} />
      </main>
      <Footer />
      <WhatsAppSticky url={WHATSAPP_URL} />
    </>
  )
}

export default App
