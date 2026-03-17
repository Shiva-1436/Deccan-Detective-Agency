import React from 'react'

// Strengths data — shown in the grid on the right side
const strengths = [
  { icon: '🏅', label: '15 Years Experience' },
  { icon: '🕐', label: '24x7 Support' },
  { icon: '🇮🇳', label: 'Pan India Presence' },
  { icon: '💰', label: 'Reasonable Charges' },
  { icon: '🔐', label: '100% Secrecy Assured' },
  { icon: '⭐', label: 'Client Satisfaction' },
  { icon: '👥', label: '5000+ Professionals' },
  { icon: '💻', label: 'In-house IT Team' },
]

function About() {
  return (
    <section id="about" className="bg-[#0f0f0f] py-24 px-6 md:px-[5%] border-t border-[#D4AF37]/10">

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* ── LEFT: Text Content ── */}
        <div className="flex flex-col">

          {/* Section tag */}
          <span className="text-[#D4AF37] text-xs uppercase tracking-[3px] font-semibold mb-4">
            About Us
          </span>

          {/* Heading */}
          <h2
            className="text-3xl md:text-4xl font-bold text-white leading-snug mb-4"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Serving Justice with{' '}
            <span className="text-[#D4AF37] italic">
              Discretion & Precision
            </span>
          </h2>

          {/* Gold divider line */}
          <div className="w-14 h-[3px] bg-gradient-to-r from-[#D4AF37] to-transparent mb-6" />

          {/* Paragraphs */}
          <p className="text-gray-400 text-base leading-relaxed mb-4">
            Deccan Detective Agency is Hyderabad's most trusted private
            investigation firm, established with a mission to deliver accurate,
            ethical, and result-oriented investigation services across South
            India and beyond.
          </p>
          <p className="text-gray-400 text-base leading-relaxed mb-4">
            With over 15 years of field experience and thousands of successfully
            resolved cases, our team combines professional intelligence methods,
            deep legal understanding, and local insights to uncover the truth —
            with complete confidentiality guaranteed at every step.
          </p>
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            Whether you are dealing with a sensitive personal matter or a
            complex corporate threat, our licensed investigators follow a
            systematic, discreet, and legally compliant approach to bring you
            peace of mind backed by verified evidence.
          </p>

          {/* CTA Button */}
          <a
            href="#contact"
            className="self-start border border-[#D4AF37]/60 text-[#D4AF37] px-7 py-3 rounded text-xs font-semibold uppercase tracking-widest no-underline hover:bg-[#D4AF37]/10 transition-colors duration-200"
          >
            Work With Us
          </a>

        </div>

        {/* ── RIGHT: Strengths + Quote ── */}
        <div className="flex flex-col gap-6">

          {/* Strengths grid card */}
          <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/15 rounded-lg p-8">
            <h3
              className="text-[#D4AF37] text-base font-bold mb-6"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Our Core Strengths
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {strengths.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/3 border border-white/5 rounded p-3"
                >
                  <span className="text-lg">{s.icon}</span>
                  <span className="text-gray-300 text-xs">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quote box */}
          <div className="relative bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/3 border-l-4 border-[#D4AF37] rounded-r-lg p-7">
            <span
              className="absolute top-2 left-4 text-5xl text-[#D4AF37]/20 leading-none"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              "
            </span>
            <p className="text-gray-300 text-base italic leading-relaxed mt-4 mb-3">
              Your secret is our responsibility. Every case is handled
              with the same commitment — to truth, to discretion, to you.
            </p>
            <span className="text-[#D4AF37] text-xs uppercase tracking-widest">
              — Deccan Detective Agency
            </span>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
