import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

// Home page — assembles all sections in order
// Each section is a completely separate component
// This file is the "director" — it just lines them up

function Home() {
  return (
    <div className="bg-[#0a0a0a]">

      {/* Fixed top navigation */}
      <Navbar />

      {/* Page sections in order */}
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      {/* Site footer */}
      <Footer />

    </div>
  )
}

export default Home
