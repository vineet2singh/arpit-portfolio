import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Showcase from './components/Showcase.jsx'
import Contact from './components/Contact.jsx'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    /* ── Scroll-triggered reveals for each zone ── */
    const sections = document.querySelectorAll('.reveal-section')
    sections.forEach((section) => {
      const children = section.querySelectorAll('.reveal-item')
      gsap.fromTo(
        children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <Showcase />
      <Contact />
    </div>
  )
}

export default App
