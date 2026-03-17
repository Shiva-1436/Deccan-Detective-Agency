import React from 'react'

const testimonials = [
  {
    initials: 'R.K.',
    name: 'R. Kumar',
    location: 'Hyderabad',
    service: 'Pre Matrimonial Investigation',
    rating: 5,
    text: 'The team at Deccan Detective was thorough, professional, and completely discreet. The report they provided helped me make one of the most important decisions of my life with clarity and confidence.',
  },
  {
    initials: 'P.R.',
    name: 'P. Reddy',
    location: 'Secunderabad',
    service: 'Corporate Investigation',
    rating: 5,
    text: 'We suspected internal fraud in our company and engaged Deccan Detective Agency. Within two weeks, they delivered ironclad evidence with a detailed report. Completely confidential and professional.',
  },
  {
    initials: 'A.S.',
    name: 'A. Sharma',
    location: 'Bangalore',
    service: 'Surveillance Investigation',
    rating: 5,
    text: 'I was skeptical at first, but their team delivered exactly what they promised. Real-time updates, a well-documented final report, and zero compromise on secrecy. Worth every rupee.',
  },
  {
    initials: 'M.V.',
    name: 'M. Verma',
    location: 'Hyderabad',
    service: 'Background Check',
    rating: 5,
    text: 'Needed a quick and reliable background check before a major business partnership. Deccan Detective delivered a comprehensive report in 48 hours. Saved me from a very costly mistake.',
  },
  {
    initials: 'S.N.',
    name: 'S. Naidu',
    location: 'Vijayawada',
    service: 'Post Matrimonial Investigation',
    rating: 5,
    text: 'A difficult and emotional situation handled with the utmost sensitivity and professionalism. The evidence they gathered was decisive. Grateful for their support throughout the entire process.',
  },
  {
    initials: 'D.M.',
    name: 'D. Mehta',
    location: 'Mumbai',
    service: 'Employee Verification',
    rating: 4,
    text: 'Used their employee verification service for three senior hires. All three reports were accurate and delivered within the promised timeline. Great service — highly recommend for businesses.',
  },
]

// Stars sub-component — receives a count prop and renders that many gold stars
function Stars({ count }) {
  return (
    <div className="flex gap-[2px]">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`text-sm ${i <= count ? 'text-[#D4AF37]' : 'text-gray-700'}`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#0c0c0c] py-24 px-6 md:px-[5%] border-t border-[#D4AF37]/10">

      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#D4AF37] text-xs uppercase tracking-[3px] font-semibold block mb-4">
            Client Stories
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Trusted by Clients{' '}
            <span className="text-[#D4AF37] italic">Across India</span>
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto mb-5" />
          <p className="text-gray-500 text-sm italic">
            Names are abbreviated to protect client privacy — a principle we
            uphold even in our testimonials.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white/2 border border-[#D4AF37]/12 rounded-lg p-7 flex flex-col relative"
            >
              {/* Large decorative quote mark */}
              <span
                className="absolute top-3 right-5 text-5xl text-[#D4AF37]/10 leading-none pointer-events-none"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                "
              </span>

              {/* Review text */}
              <p className="text-gray-400 text-sm leading-relaxed italic flex-1 mb-5">
                {t.text}
              </p>

              {/* Footer — avatar + name + stars */}
              <div className="flex items-center gap-3 border-t border-[#D4AF37]/10 pt-4">

                {/* Avatar circle */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#a8841f] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#0a0a0a] text-xs font-bold">
                    {t.initials}
                  </span>
                </div>

                {/* Name and service */}
                <div className="flex-1">
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-[#D4AF37] text-xs">{t.service}</p>
                  <p className="text-gray-600 text-xs">📍 {t.location}</p>
                </div>

                {/* Stars — using Stars sub-component with props */}
                <Stars count={t.rating} />

              </div>
            </div>
          ))}
        </div>

        {/* Aggregate rating badge */}
        <div className="flex items-center justify-center gap-6 bg-[#D4AF37]/6 border border-[#D4AF37]/20 rounded-xl p-7 max-w-md mx-auto">
          <span
            className="text-5xl font-black text-[#D4AF37]"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            4.9
          </span>
          <div>
            <div className="text-[#D4AF37] text-xl tracking-widest mb-1">
              ★★★★★
            </div>
            <p className="text-gray-500 text-xs">
              Average Rating from 400+ Verified Clients
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Testimonials
