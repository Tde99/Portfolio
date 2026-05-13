import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Terminal from '@/components/GhostTerminal'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import CircuitConnector from '@/components/CircuitConnector'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CircuitConnector />
        <Projects />
        <CircuitConnector />
        <Experience />
        <CircuitConnector />
        <Skills />
        <CircuitConnector />
        <Terminal />
        <CircuitConnector />
        <About />
        <CircuitConnector />
        <Contact />
      </main>
      <Footer />
    </>
  )
}