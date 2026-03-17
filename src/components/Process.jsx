import React from 'react'

const steps = [
  {
    number: '01',
    title: 'Free Initial Consultation',
    desc: 'Reach out via call, WhatsApp, or our contact form. We listen to your case details in complete confidence and provide an honest assessment of how we can help — at no charge.',
  },
  {
    number: '02',
    title: 'Case Analysis & Planning',
    desc: 'Our senior investigators analyse your case, identify key objectives, and build a strategic investigation plan tailored to your specific situation and timeline.',
  },
  {
    number: '03',
    title: 'Discreet Field Investigation',
    desc: 'Our trained agents carry out covert surveillance, background verification, and evidence gathering using professional tools — all without alerting the subject.',
  },
  {
    number: '04',
    title: 'Evidence Documentation',
    desc: 'Every finding is meticulously documented: photos, videos, witness statements, records, and location data — compiled into a structured, legally admissible format.',
  },
  {
    number: '05',
    title: 'Detailed Report Delivery',
    desc: 'You receive a comprehensive investigation report with all evidence, findings, and our expert analysis. We walk you through every detail at your preferred time.',
  },
  {
    number: '06',
    title: 'Post-Case Support',
    desc: "We don't disappear after delivery. Our team remains available for follow-up inquiries, legal consultations, and any additional investigation work you may need.",
  },
]

function Process() {
  return (
    <section id="process" className="bg-[#080808] py-24 px-6 md:px-[5%] border-t border-[#D4AF37]/10">

      <div className="max-w-3xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-xs uppercase tracking-[3px] font-semibold block mb-4">
            How We Work
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Our{' '}
            <span className="text-[#D4AF37] italic">Investigation Process</span>
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto mb-5" />
          <p className="text-gray-500 text-base leading-relaxed">
            A structured, transparent process so you always know where your
            case stands — from first contact to final report.
          </p>
        </div>

        {/* Steps timeline */}
        <div className="flex flex-col">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6 relative pb-10">

              {/* Vertical connector line — not shown on last item */}
              {index < steps.length - 1 && (
                <div className="absolute left-7 top-14 bottom-0 w-[2px] bg-gradient-to-b from-[#D4AF37]/30 to-transparent" />
              )}

              {/* Step number circle */}
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#a8841f] flex items-center justify-center z-10">
                <span
                  className="text-[#0a0a0a] text-sm font-black"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {step.number}
                </span>
              </div>

              {/* Step content */}
              <div className="pt-3">
                <h3
                  className="text-white text-lg font-bold mb-2"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Process
