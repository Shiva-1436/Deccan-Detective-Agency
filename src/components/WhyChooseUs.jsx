import React from 'react'

const reasons = [
  {
    icon: '🛡️',
    title: 'Certified & Licensed Investigators',
    desc: 'All our investigators are government-certified, professionally trained, and operate within the legal framework — ensuring every piece of evidence is valid and admissible in court.',
  },
  {
    icon: '🔏',
    title: 'Absolute Confidentiality',
    desc: 'Your identity, case details, and all communication remain strictly confidential. We operate on a need-to-know basis with secure encrypted reporting at all times.',
  },
  {
    icon: '📍',
    title: 'Local Expertise, National Reach',
    desc: 'Deep roots in Hyderabad and Telangana, with an operational network spanning all major Indian cities for pan-India investigation assignments.',
  },
  {
    icon: '⏱️',
    title: 'Fast Turnaround Times',
    desc: 'We understand urgency. Our team responds within hours and delivers preliminary findings faster than any competitor — without compromising accuracy.',
  },
  {
    icon: '📁',
    title: 'Evidence-Backed Reports',
    desc: 'Every investigation concludes with a comprehensive report including photographs, video footage, written statements, and legally documented findings.',
  },
  {
    icon: '💬',
    title: '24x7 Client Support',
    desc: 'Our support team is available around the clock. You will always reach a human, receive regular updates, and never be left wondering about your case status.',
  },
]

function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#0c0c0c] py-24 px-6 md:px-[5%] border-t border-[#D4AF37]/10">

      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#D4AF37] text-xs uppercase tracking-[3px] font-semibold block mb-4">
            Why Deccan Detective
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            The Difference You'll{' '}
            <span className="text-[#D4AF37] italic">Feel Immediately</span>
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto mb-5" />
          <p className="text-gray-500 text-base leading-relaxed">
            Choosing the right detective agency is critical. Here's why
            thousands of clients across India trust Deccan Detective Agency
            with their most sensitive matters.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="bg-white/2 border border-[#D4AF37]/10 rounded-lg p-8 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5 transition-all duration-300"
            >
              <span className="text-4xl block mb-5">{r.icon}</span>
              <h3
                className="text-white text-base font-bold mb-3"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {r.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div className="bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 border border-[#D4AF37]/25 rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <span className="text-4xl">🤝</span>
            <div>
              <p
                className="text-white text-xl font-bold mb-1"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Ready to get to the truth?
              </p>
              <p className="text-gray-400 text-sm">
                First consultation is always free and strictly confidential.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="bg-gradient-to-r from-[#D4AF37] to-[#a8841f] text-[#0a0a0a] px-8 py-4 rounded text-sm font-bold uppercase tracking-widest no-underline whitespace-nowrap hover:opacity-90 transition-opacity duration-200"
          >
            Start Your Case
          </a>
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
