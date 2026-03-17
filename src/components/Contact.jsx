import React, { useState } from 'react'

const contactInfo = [
  { icon: '📞', label: 'Phone / WhatsApp', value: '+91 9182553042' },
  { icon: '📧', label: 'Email', value: 'info@deccandetective.com' },
  { icon: '📍', label: 'Office', value: 'Banjara Hills, Hyderabad — 500034' },
  { icon: '🕐', label: 'Availability', value: '24 x 7 — Always Available' },
]

function Contact() {
  // Controlled form — React controls every input's value via state
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })

  // submitted state — shows success message after form submit
  const [submitted, setSubmitted] = useState(false)

  // Single handler for all inputs — updates the right field using e.target.name
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault() // prevents page reload on form submit
    console.log('Form submitted:', form)
    setSubmitted(true)
    setForm({ name: '', phone: '', email: '', service: '', message: '' })
  }

  return (
    <section id="contact" className="bg-[#0a0a0a] py-24 px-6 md:px-[5%] border-t border-[#D4AF37]/10">

      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#D4AF37] text-xs uppercase tracking-[3px] font-semibold block mb-4">
            Get In Touch
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Start Your{' '}
            <span className="text-[#D4AF37] italic">Free Consultation</span>
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto mb-5" />
          <p className="text-gray-500 text-base leading-relaxed">
            Your first consultation is completely free and strictly
            confidential. Reach out by any method below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* ── LEFT: Contact info (2 cols) ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            <h3
              className="text-[#D4AF37] text-base font-bold"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Contact Details
            </h3>

            {/* Info items */}
            <div className="flex flex-col gap-5">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span className="text-2xl mt-1">{item.icon}</span>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">
                      {item.label}
                    </p>
                    <p className="text-white text-sm font-medium">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Privacy note */}
            <div className="flex gap-4 bg-[#D4AF37]/6 border border-[#D4AF37]/15 rounded-lg p-5 mt-2">
              <span className="text-xl flex-shrink-0">🔐</span>
              <p className="text-gray-500 text-xs leading-relaxed italic">
                All case details shared with us are strictly confidential
                and will never be disclosed to any third party under any
                circumstances.
              </p>
            </div>

          </div>

          {/* ── RIGHT: Contact form (3 cols) ── */}
          <div className="lg:col-span-3 bg-white/2 border border-[#D4AF37]/12 rounded-xl p-8">

            {/* Show success message after submit */}
            {submitted ? (
              <div className="flex flex-col items-center text-center py-10 gap-4">
                <span className="text-5xl">✅</span>
                <h3
                  className="text-[#D4AF37] text-2xl font-bold"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Message Received!
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Thank you for reaching out. Our team will contact you
                  within 2 to 4 hours in complete confidence.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 border border-[#D4AF37]/40 text-[#D4AF37] px-6 py-2 rounded text-xs uppercase tracking-widest cursor-pointer bg-transparent hover:bg-[#D4AF37]/10 transition-colors duration-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Name + Phone row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-gray-500 text-xs uppercase tracking-widest">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="bg-white/4 border border-[#D4AF37]/20 rounded px-4 py-3 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-colors duration-200 placeholder-gray-600"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-gray-500 text-xs uppercase tracking-widest">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="bg-white/4 border border-[#D4AF37]/20 rounded px-4 py-3 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-colors duration-200 placeholder-gray-600"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-500 text-xs uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="bg-white/4 border border-[#D4AF37]/20 rounded px-4 py-3 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-colors duration-200 placeholder-gray-600"
                  />
                </div>

                {/* Service dropdown */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-500 text-xs uppercase tracking-widest">
                    Service Required
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="bg-[#0a0a0a] border border-[#D4AF37]/20 rounded px-4 py-3 text-gray-400 text-sm outline-none focus:border-[#D4AF37]/50 transition-colors duration-200 cursor-pointer"
                  >
                    <option value="">Select a Service</option>
                    <option>Pre Matrimonial Investigation</option>
                    <option>Post Matrimonial Investigation</option>
                    <option>Corporate Investigation</option>
                    <option>Employee Verification</option>
                    <option>Background Check</option>
                    <option>Surveillance Investigation</option>
                    <option>Loyalty Test Investigation</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-500 text-xs uppercase tracking-widest">
                    Brief Case Description *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your situation (your message is completely confidential)"
                    required
                    rows={4}
                    className="bg-white/4 border border-[#D4AF37]/20 rounded px-4 py-3 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-colors duration-200 placeholder-gray-600 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#D4AF37] to-[#a8841f] text-[#0a0a0a] py-4 rounded text-sm font-bold uppercase tracking-widest cursor-pointer border-none hover:opacity-90 transition-opacity duration-200"
                >
                  Send Confidential Message
                </button>

              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
