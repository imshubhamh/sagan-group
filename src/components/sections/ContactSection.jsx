import { useState } from 'react'
import { DIVISIONS } from '../../data/divisions'
import { Reveal, SectionHead, ContactRow } from '../ui'

export default function ContactSection({ standalone = false }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', division: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true) }, 1800)
  }

  const set = (k, v) => { setForm(prev => ({ ...prev, [k]: v })); setErrors(prev => ({ ...prev, [k]: '' })) }

  return (
    <section className={`py-24 px-4 ${standalone ? '' : 'bg-brand-bg'}`} id="contact">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <SectionHead
            label="Contact Us"
            title="Let's Start a Conversation"
            subtitle="Whether you're a retailer, partner, event organiser or individual customer — we'd love to hear from you."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">

          {/* Form */}
          <Reveal>
            <div className="bg-white rounded-2xl border border-brand-border p-6 sm:p-8 shadow-card">
              {sent ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="text-5xl mb-5">✅</div>
                  <h3 className="font-display text-2xl font-bold text-brand-text mb-3">Thank You!</h3>
                  <p className="text-brand-muted text-sm leading-relaxed mb-6 max-w-xs">
                    Your message has been received. Our team will get back to you within 24 business hours.
                  </p>
                  <button onClick={() => { setSent(false); setForm({ name:'',email:'',phone:'',division:'',message:'' }) }} className="btn-outline">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11.5px] font-bold uppercase tracking-wider text-brand-muted mb-2">Full Name *</label>
                      <input className={`form-input ${errors.name ? 'border-red-400' : ''}`} placeholder="Rajesh Kumar" value={form.name} onChange={e => set('name', e.target.value)} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-[11.5px] font-bold uppercase tracking-wider text-brand-muted mb-2">Email Address *</label>
                      <input type="email" className={`form-input ${errors.email ? 'border-red-400' : ''}`} placeholder="rajesh@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11.5px] font-bold uppercase tracking-wider text-brand-muted mb-2">Phone Number</label>
                      <input className="form-input" placeholder="+91 731730 3692" value={form.phone} onChange={e => set('phone', e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-[11.5px] font-bold uppercase tracking-wider text-brand-muted mb-2">Division of Interest</label>
                      <select className="form-input" value={form.division} onChange={e => set('division', e.target.value)} style={{ appearance: 'none' }}>
                        <option value="">Select Division</option>
                        {DIVISIONS.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                        <option value="General">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11.5px] font-bold uppercase tracking-wider text-brand-muted mb-2">Your Message *</label>
                    <textarea className={`form-input resize-none min-h-[120px] ${errors.message ? 'border-red-400' : ''}`} placeholder="Tell us how we can help…" rows={5} value={form.message} onChange={e => set('message', e.target.value)} />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" disabled={sending} className="btn-primary w-full justify-center">
                    {sending ? (
                      <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending…</>
                    ) : (
                      <>Send Message
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-brand-border p-6 sm:p-7 shadow-card">
                <h3 className="font-display text-xl font-bold text-brand-text mb-6">Get In Touch</h3>
                <div className="space-y-5">
                  <ContactRow icon="📍" label="Head Office" value="SAGAN Complex, Karwi, Chitrkoot, Uttar Pradesh – 210209" />
                  <ContactRow icon="📞" label="Phone" value="+91 73173 03692 · +91 63954 01189" />
                  <ContactRow icon="📧" label="Email" value="info@sagangroup.in · support@sagangroup.in" />
                  <ContactRow icon="⏰" label="Working Hours" value="Mon – Sat: 9:00 AM – 6:30 PM IST" />
                </div>
              </div>

              {/* Division contacts */}
              <div className="bg-white rounded-2xl border border-brand-border p-6 shadow-card">
                <h3 className="font-display text-lg font-bold text-brand-text mb-4">Division Contacts</h3>
                <div className="space-y-3">
                  {DIVISIONS.map(d => (
                    <div key={d.id} className="flex items-center justify-between py-2.5 border-b border-brand-border last:border-0">
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">{d.icon}</span>
                        <span className="text-sm font-semibold text-brand-text">{d.name}</span>
                      </div>
                      <span className="text-xs text-brand-muted font-mono">+91 98765 432{10 + DIVISIONS.indexOf(d)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 text-center border border-blue-100">
                <div className="text-4xl mb-3">🗺️</div>
                <div className="font-display text-base font-bold text-blue-600 mb-2">Find Us on the Map</div>
                <div className="text-sm text-brand-muted mb-4">SAGAN Complex, Karwi, Chitrkoot, Uttar Pradesh – 210209</div>
                <a href="https://maps.app.goo.gl/8qhmH6MKaSa6R7kj9" target="_blank" rel="noreferrer" className="btn-primary !py-2.5 !px-5 text-xs">
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
