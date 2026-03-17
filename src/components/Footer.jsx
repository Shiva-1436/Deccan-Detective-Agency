import React from 'react'

const footerServices = [
  'Pre Matrimonial Investigation',
  'Post Matrimonial Investigation',
  'Corporate Investigation',
  'Employee Verification',
  'Background Check',
  'Surveillance Investigation',
  'Loyalty Test Investigation',
]

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Our Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#D4AF37]/15">

      {/* Main footer grid */}
      <div className="max-w-6xl mx-auto px-6 md:px-[5%] py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-5">
            <a href="#home" className="flex items-center gap-2 no-underline">
              <span className="text-xl">🔎</span>
              <span
                className="font-bold text-lg text-white"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Deccan
                <span className="text-[#D4AF37]"> Detective</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed">
              Hyderabad's most trusted private investigation agency.
              Professional, discreet, and reliable — serving clients
              across India since 2010.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-[#D4AF37]/8 border border-[#D4AF37]/15 flex items-center justify-center text-sm hover:bg-[#D4AF37]/20 transition-colors duration-200 no-underline"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-[#D4AF37] text-sm font-bold"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Quick Links
            </h4>
            <ul className="list-none m-0 p-0 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-500 text-sm no-underline hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-[#D4AF37] text-sm font-bold"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Our Services
            </h4>
            <ul className="list-none m-0 p-0 flex flex-col gap-3">
              {footerServices.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-gray-500 text-sm no-underline hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-[#D4AF37] text-sm font-bold"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Contact Us
            </h4>
            <div className="flex flex-col gap-4">
              {[
                { icon: '📞', text: '+91 98765 43210' },
                { icon: '📧', text: 'info@deccandetective.com' },
                { icon: '📍', text: 'Banjara Hills, Hyderabad 500034' },
                { icon: '🕐', text: 'Open 24 x 7' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-base mt-[1px]">{item.icon}</span>
                  <span className="text-gray-500 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="bg-gradient-to-r from-[#D4AF37] to-[#a8841f] text-[#0a0a0a] px-5 py-3 rounded text-xs font-bold uppercase tracking-widest no-underline text-center hover:opacity-90 transition-opacity duration-200"
            >
              Free Consultation
            </a>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6 px-6 md:px-[5%]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Deccan Detective Agency. All rights reserved. | Hyderabad, Telangana, India
          </p>
          <p className="text-gray-700 text-xs italic">
            All investigations are conducted within the legal framework of India. Client information is strictly confidential.
          </p>
        </div>
      </div>

    </footer>
  )
}

export default Footer
