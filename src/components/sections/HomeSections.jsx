import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DIVISIONS, STATS, TESTIMONIALS, WHY_US, GALLERY } from '../../data/divisions'
import { Reveal, Counter, SectionHead, Stars } from '../ui'

/* ════════ HERO ════════ */
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-amber-50/30 pt-14">
      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-blue-600/5 pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-[360px] h-[360px] rounded-full bg-amber-500/5 pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-[11.5px] font-bold tracking-widest uppercase rounded-full px-4 py-2 mb-7 animate-float-up opacity-0" style={{ animationFillMode: 'forwards' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              Trusted Since 2000
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-text leading-[1.05] tracking-tight mb-7 animate-float-up opacity-0 delay-100" style={{ animationFillMode: 'forwards' }}>
              Building India's<br />
              <span className="text-blue-600">Trusted</span><br />
              Business Legacy
            </h1>

            <p className="text-brand-muted text-lg leading-relaxed mb-9 max-w-lg animate-float-up opacity-0 delay-200" style={{ animationFillMode: 'forwards' }}>
              Five powerful divisions. One unified vision. SAGAN Group delivers quality across dairy, foods, hospitality, garments and confectionery — touching millions of lives every day.
            </p>

            <div className="flex flex-wrap gap-3 mb-10 animate-float-up opacity-0 delay-300" style={{ animationFillMode: 'forwards' }}>
              <Link to="/businesses" className="btn-primary">
                Explore Our Businesses
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
              <Link to="/about" className="btn-outline">Our Story</Link>
            </div>

            {/* Division pills */}
            <div className="flex flex-wrap gap-2 animate-float-up opacity-0 delay-400" style={{ animationFillMode: 'forwards' }}>
              {DIVISIONS.map((d) => (
                <Link
                  key={d.id}
                  to={`/businesses/${d.id}`}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold px-3 py-1.5 rounded-full border transition-all hover:-translate-y-0.5"
                  style={{ background: d.lightBg, color: d.color, borderColor: d.borderColor }}
                >
                  <span>{d.icon}</span> {d.short}
                </Link>
              ))}
            </div>
          </div>

          {/* Right – image collage */}
          <div className="relative hidden lg:block animate-fade-in opacity-0 delay-200" style={{ animationFillMode: 'forwards' }}>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-3 mt-8">
                <img src={DIVISIONS[0].img} alt="SAGAN Dairy" className="w-full h-44 object-cover rounded-2xl" />
                <img src={DIVISIONS[2].img} alt="SAGAN Foods" className="w-full h-36 object-cover rounded-2xl" />
              </div>
              <div className="flex flex-col gap-3">
                <img src={DIVISIONS[3].img} alt="SAGAN Guest House" className="w-full h-36 object-cover rounded-2xl" />
                <img src={DIVISIONS[1].img} alt="SAGAN Sweets" className="w-full h-44 object-cover rounded-2xl" />
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -left-6 bg-white border border-brand-border rounded-2xl px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
              <div className="text-[10.5px] text-brand-muted font-bold uppercase tracking-widest mb-1">Trusted by</div>
              <div className="font-display text-3xl font-bold text-brand-text">50,000+</div>
              <div className="text-xs text-brand-muted">Customers Across India</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════ STATS BAR ════════ */
export function StatsSection() {
  return (
    <section className="bg-blue-600 py-16 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-blue-500/40">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="text-center px-6 py-2">
                <div className="font-display text-4xl md:text-5xl font-bold text-white mb-2 leading-none">
                  <Counter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-blue-200 text-sm font-medium">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════ DIVISIONS CARDS ════════ */
export function DivisionsSection() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <SectionHead
            label="Our Businesses"
            title="Five Divisions. One Group."
            subtitle="Each SAGAN division is a specialist in its field, backed by the shared values and infrastructure of the SAGAN Group."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIVISIONS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.07}>
              <Link to={`/businesses/${d.id}`} className="card card-hover group block">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{d.icon}</span>
                    <div>
                      <div className="font-display font-bold text-brand-text text-lg leading-tight">{d.name}</div>
                      <div className="text-xs font-semibold" style={{ color: d.color }}>{d.tagline}</div>
                    </div>
                  </div>
                  <p className="text-brand-muted text-sm leading-relaxed mb-4 line-clamp-2">{d.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {d.products.slice(0, 3).map((p) => (
                      <span key={p.name} className="text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{ background: d.lightBg, color: d.color }}>
                        {p.name}
                      </span>
                    ))}
                    {d.products.length > 3 && <span className="text-[11px] text-brand-muted px-1.5 py-1">+{d.products.length - 3}</span>}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold transition-colors" style={{ color: d.color }}>
                    Learn More
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════ WHY CHOOSE US ════════ */
export function WhyUsSection() {
  return (
    <section className="py-24 px-4 bg-brand-bg">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <SectionHead
            label="Why SAGAN"
            title="What Sets Us Apart"
            subtitle="Decades of experience, a customer-first mindset and relentless commitment to quality define the SAGAN way."
          />
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_US.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.07}>
              <div className="why-card p-8 rounded-2xl bg-white border border-brand-border hover:border-blue-200 hover:shadow-hover transition-all duration-300">
                <div className="text-3xl mb-4">{w.icon}</div>
                <h3 className="font-display text-lg font-bold text-brand-text mb-3">{w.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{w.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════ OVERVIEW / ABOUT SNIPPET ════════ */
export function OverviewSection() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div>
              <div className="section-label">Who We Are</div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-text tracking-tight leading-tight mb-6">
                A Diversified Group Built on{' '}
                <span className="text-blue-600">Trust & Quality</span>
              </h2>
              <p className="text-brand-muted text-base leading-relaxed mb-5">
                Founded in 2000, SAGAN Group has grown from a single dairy business into one of the most respected multi-division conglomerates in the region. Our foundation is simple: deliver genuine quality, earn genuine trust.
              </p>
              <p className="text-brand-muted text-base leading-relaxed mb-8">
                With operations spanning dairy products, confectionery, essential foods, hospitality and garments, we serve individuals, families, retailers, institutions and corporate clients across eight states.
              </p>
              <div className="flex gap-12 mb-8">
                {[{ n: '2000', l: 'Founded' }, { n: '8', l: 'States' }, { n: '500+', l: 'Employees' }].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-3xl font-bold text-blue-600">{s.n}</div>
                    <div className="text-xs text-brand-muted font-semibold uppercase tracking-wider mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-primary">
                Read Our Full Story
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <img
                src={DIVISIONS[3].img}
                alt="SAGAN Group"
                className="w-full rounded-2xl object-cover h-[420px]"
              />
              <div className="absolute top-6 -right-5 bg-blue-600 text-white rounded-2xl px-6 py-5 shadow-blue hidden sm:block">
                <div className="font-display text-3xl font-bold">25+</div>
                <div className="text-blue-200 text-[11px] font-bold uppercase tracking-wider">Years of Trust</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ════════ GALLERY ════════ */
export function GallerySection() {
  return (
    <section className="py-24 px-4 bg-brand-bg">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <SectionHead label="Gallery" title="A Glimpse Into SAGAN" />
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.img} delay={i * 0.06}>
              <div className="relative overflow-hidden rounded-2xl group aspect-[4/3]">
                <img
                  src={g.img}
                  alt={g.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-text/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-sm font-semibold">{g.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════ TESTIMONIALS ════════ */
export function TestimonialsSection() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <SectionHead
            label="Testimonials"
            title="What Our Customers Say"
            subtitle="Real stories from the people who trust and rely on SAGAN Group every day."
          />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <div className="bg-white border border-brand-border rounded-2xl p-6 hover:shadow-hover hover:border-blue-200 transition-all duration-300">
                <Stars count={t.stars} />
                <p className="text-brand-muted text-sm leading-relaxed my-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-brand-border">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-bold text-brand-text">{t.name}</div>
                    <div className="text-xs text-brand-muted">{t.role}</div>
                    <div className="text-[10.5px] text-blue-600 font-bold mt-0.5">{t.division}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════ CTA BANNER ════════ */
export function CtaBanner() {
  return (
    <section className="py-20 px-4 bg-blue-600">
      <Reveal>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5 tracking-tight">
            Ready to Partner with SAGAN?
          </h2>
          <p className="text-blue-100 text-base leading-relaxed mb-8">
            Whether you're a retailer, event organiser, bulk buyer or an individual customer — we'd love to connect.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-blue-600 px-7 py-3.5 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors">
              Get in Touch
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <Link to="/products" className="inline-flex items-center gap-2 border-2 border-white/40 text-white px-7 py-3.5 rounded-lg text-sm font-bold hover:bg-white/10 transition-colors">
              Browse Products
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
