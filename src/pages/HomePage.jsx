import { motion } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Projects from '../components/Projects.jsx'
import ServicesSection from '../components/ProcessSection.jsx'
import Clients from '../components/Clients.jsx'
import Contact from '../components/Contact.jsx'
import PointerGlow from '../components/PointerGlow.jsx'

function HomePage({ copy }) {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PointerGlow />
      <div className="noise-overlay" />
      <div className="scanline" />
      <Navbar copy={copy} />
      <Hero copy={copy} onExplore={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} />
      <About copy={copy} />
      <ServicesSection copy={copy} />
      <Projects copy={copy} />
      <Clients copy={copy} />
      <Contact copy={copy} />
    </motion.main>
  )
}

export default HomePage