import React from 'react'
import services from '../data/services'

// ServiceCard — reusable component that receives one service object as a prop
// Props are like function arguments — parent passes data, child displays it
function ServiceCard({ service }) {
  return (
    <div className="bg-white/2 border border-[#D4AF37]/12 rounded-lg p-8 flex flex-col hover:border-[#D4AF37]/35 hover:bg-[#D4AF37]/5 transition-all duration-300">

      {/* Card header — icon + tag */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-4xl">{service.icon}</span>
        <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
          {service.tag}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-white text-lg font-bold mb-3 leading-snug"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">
        {service.description}
      </p>

      {/* Enquire link */}
      <a
        href="#contact"
        className="text-[#D4AF37] text-xs uppercase tracking-widest font-semibold no-underline border-t border-[#D4AF37]/15 pt-4 hover:tracking-[3px] transition-all duration-200"
      >
        Enquire Now →
      </a>

    </div>
  )
}

function Services() {
  return (
    <section id="services" className="bg-[#080808] py-24 px-6 md:px-[5%] border-t border-[#D4AF37]/10">

      {/* Section header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-[#D4AF37] text-xs uppercase tracking-[3px] font-semibold block mb-4">
          What We Do
        </span>
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Our{' '}
          <span className="text-[#D4AF37] italic">Investigation Services</span>
        </h2>
        <div className="w-12 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto mb-5" />
        <p className="text-gray-500 text-base leading-relaxed">
          From personal matters to corporate threats — we offer a full spectrum
          of discreet, professional investigation services across Hyderabad and
          all of India.
        </p>
      </div>

      {/* Services grid — rendered dynamically using .map() */}
      {/* Each service in the array becomes a ServiceCard component */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          // key prop is required when rendering lists — helps React track items
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

    </section>
  )
}

export default Services
