import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') !== 'light'
  })
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [showBackTop, setShowBackTop] = useState(false)
  const cursorRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    if (newTheme) {
      document.body.classList.remove('light')
    } else {
      document.body.classList.add('light')
    }
  }

  // Custom cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Back to top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-0.5 z-9999"
        css={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
      >
        <div
          className="h-full w-full"
          style={{ background: 'linear-gradient(90deg, #7c3aed, #a855f7, #06b6d4)' }}
        />
      </motion.div>

      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="hidden lg:block custom-cursor"
        style={{
          left: cursorPos.x - 10,
          top: cursorPos.y - 10,
        }}
      />

      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
            top: '10%',
            left: '5%',
            filter: 'blur(60px)',
            animation: 'pulse-glow 8s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
            top: '60%',
            right: '8%',
            filter: 'blur(60px)',
            animation: 'pulse-glow 10s ease-in-out infinite 2s',
          }}
        />
        <div
          className="absolute w-64 h-64 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)',
            top: '35%',
            left: '50%',
            filter: 'blur(80px)',
            animation: 'pulse-glow 12s ease-in-out infinite 4s',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <Navbar isDark={isDark} toggleTheme={toggleTheme} scrollToSection={scrollToSection} />
        <main>
          <Hero scrollToSection={scrollToSection} />
          <About />
          <Projects />
          <Services />
          <Contact />
        </main>
        <Footer scrollToSection={scrollToSection} />
      </div>

      {/* Back to top button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showBackTop ? 1 : 0,
          scale: showBackTop ? 1 : 0,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold"
        style={{
          background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
          boxShadow: '0 4px 20px rgba(124, 58, 237, 0.5)',
        }}
        aria-label="Back to top"
      >
        ↑
      </motion.button>
    </div>
  )
}

export default App