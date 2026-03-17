import React from 'react'
import heroVideo from '../assets/hero-bg.mp4'

// Stats data — shown at bottom of hero section
const stats = [
  { number: '15+', label: 'Years Experience' },
  { number: '4000+', label: 'Cases Solved' },
  { number: '2000+', label: 'Private Investigations' },
  { number: '100%', label: 'Confidentiality' },
]

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-[70px]"
    >

      {/* ── LAYER 1: Background Video ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src={heroVideo}
        // src="https://videos.pexels.com/video-files/3141207/3141207-uhd_2560_1440_25fps.mp4"
      />

      {/* ── LAYER 2: Dark overlay so text is readable ── */}
      {/* Without this overlay, text would be hard to read over the video */}
      <div className="absolute inset-0 bg-[#0a0a0a]/75 z-10" />

      {/* ── LAYER 3: Gold gradient overlay for atmosphere ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/30 via-transparent to-[#0a0a0a]/80 z-10 pointer-events-none" />

      {/* ── LAYER 4: Main content — sits on top of everything ── */}
      <div className="relative z-20 text-center px-6 md:px-[5%] max-w-4xl mx-auto">

        {/* Eyebrow label */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="w-12 h-[1px] bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs uppercase tracking-[3px] font-semibold">
            Hyderabad's Most Trusted
          </span>
          <span className="w-12 h-[1px] bg-[#D4AF37]" />
        </div>

        {/* Main heading */}
        <h1
          className="text-6xl md:text-8xl font-black text-white leading-none mb-6"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Deccan
          <br />
          <span className="text-[#D4AF37] italic">Detective</span>
          <br />
          Agency
        </h1>

        {/* Subtext */}
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
          Professional. Discreet. Reliable. We uncover the truth with
          certified investigators, advanced surveillance, and verified evidence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="#contact"
            className="bg-gradient-to-r from-[#D4AF37] to-[#a8841f] text-[#0a0a0a] px-8 py-4 rounded text-sm font-bold uppercase tracking-widest no-underline hover:opacity-90 transition-opacity duration-200"
          >
            Get Free Consultation
          </a>
          <a
            href="#services"
            className="border border-[#D4AF37]/60 text-[#D4AF37] px-8 py-4 rounded text-sm font-semibold uppercase tracking-widest no-underline hover:bg-[#D4AF37]/10 transition-colors duration-200"
          >
            View Our Services
          </a>
        </div>

        {/* Trust badge */}
        <div className="inline-flex items-center gap-2 bg-black/40 border border-[#D4AF37]/20 rounded-full px-5 py-2 backdrop-blur-sm">
          <span className="text-sm">🔒</span>
          <span className="text-gray-300 text-xs tracking-wide">
            All inquiries are 100% confidential and secure
          </span>
        </div>

      </div>

      {/* ── LAYER 5: Stats bar at bottom ── */}
      <div className="relative z-20 w-full max-w-4xl mx-auto mt-16 border-t border-b border-[#D4AF37]/20 bg-black/50 backdrop-blur-sm">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col items-center py-6 px-4 ${
                index !== stats.length - 1
                  ? 'border-r border-[#D4AF37]/20'
                  : ''
              }`}
            >
              <span
                className="text-3xl md:text-4xl font-black text-[#D4AF37]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {stat.number}
              </span>
              <span className="text-gray-400 text-xs uppercase tracking-widest mt-1 text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default Hero
