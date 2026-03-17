import React, { useState, useEffect } from 'react'
import logo from '../assets/logo.png'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function handleNavClick() {
    setMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a] shadow-[0_2px_24px_rgba(212,175,55,0.15)]'
          : 'bg-[#0a0a0a]/90'
      }`}
    >

      {/* ── MAIN NAV ROW ── */}
      <div className="flex items-center justify-between px-6 md:px-[5%] h-[70px]">

        {/* LOGO */}
       <a href="#home" className="flex items-center gap-3 no-underline">
  {/* Logo image */}
  <img
    src={logo}
    alt="Deccan Detective Agency Logo"
    className="h-10 w-auto object-contain"
  />
  {/* Company name next to logo */}
  <span
    className="font-bold text-lg text-white hidden sm:block"
    style={{ fontFamily: 'Georgia, serif' }}
  >
    Deccan
    <span className="text-[#D4AF37]"> Detective </span>
      Agency
  </span>
</a>

        {/* DESKTOP LINKS — hidden below lg screens */}
        <ul className="hidden lg:flex items-center gap-6 m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.label} className="list-none">
              <a
                href={link.href}
                className="text-gray-400 no-underline text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* DESKTOP CTA — hidden below lg */}
        <a
          href="#contact"
          className="hidden lg:block bg-gradient-to-r from-[#D4AF37] to-[#a8841f] text-[#0a0a0a] px-4 py-2 rounded text-xs font-bold uppercase tracking-widest no-underline whitespace-nowrap hover:opacity-90 transition-opacity duration-200 flex-shrink-0"
        >
          Free Consultation
        </a>

        {/* HAMBURGER — visible below lg */}
        <button
          className="lg:hidden flex flex-col justify-center items-center gap-[5px] bg-transparent border border-[#D4AF37]/40 rounded p-2 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {/* Animated hamburger bars */}
          <span
            className={`block w-5 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>

      </div>

      {/* ── MOBILE MENU ── slides in when menuOpen is true ── */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0a0a0a] border-t border-[#D4AF37]/20 px-6 py-4">

          {/* All nav links */}
          <ul className="m-0 p-0 list-none flex flex-col">
            {navLinks.map((link) => (
              <li
                key={link.label}
                className="border-b border-[#D4AF37]/10"
              >
                <a
                  href={link.href}
                  className="text-gray-400 no-underline text-sm uppercase tracking-widest hover:text-[#D4AF37] transition-colors duration-200 block py-3"
                  onClick={handleNavClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile CTA Button */}
          <a
            href="#contact"
            className="mt-4 bg-gradient-to-r from-[#D4AF37] to-[#a8841f] text-[#0a0a0a] py-3 rounded text-xs font-bold uppercase tracking-widest no-underline text-center block hover:opacity-90 transition-opacity duration-200"
            onClick={handleNavClick}
          >
            Free Consultation
          </a>

          {/* Contact info in mobile menu */}
          <div className="mt-4 pt-4 border-t border-[#D4AF37]/10 flex flex-col gap-2">
            <p className="text-[#D4AF37] text-xs uppercase tracking-widest m-0">
              📞 +91 98765 43210
            </p>
            <p className="text-gray-500 text-xs m-0">
              🕐 Available 24x7 — Always Confidential
            </p>
          </div>

        </div>
      </div>

    </nav>
  )
}

export default Navbar
