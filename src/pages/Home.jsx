import React from 'react'
import Hero from '../components/Hero'
import Projects from '../components/projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import About from '../components/About'
import Services from '../components/Services'

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}

export default Home