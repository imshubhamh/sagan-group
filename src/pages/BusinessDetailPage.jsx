import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { DIVISIONS } from '../data/divisions'
import { Reveal, SectionHead, Breadcrumb, Stars } from '../components/ui'
import { TestimonialsSection } from '../components/sections/HomeSections'
import ContactSection from '../components/sections/ContactSection'

export default function BusinessDetailPage() {
  const { id } = useParams()
  const division = DIVISIONS.find(d => d.id === id)

  useEffect(() => {
    if (division) document.title = `${division.name} – SAGAN Group`
  }, [division])

  if (!division) return <Navigate to="/businesses" replace />

  const otherDivisions = DIVISIONS.filter(d => d.id !== id)

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 px-4 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${division.lightBg} 0%, #ffffff 60%)` }}>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none" style={{ background: division.color, filter: 'blur(80px)', transform: 'translate(30%, -30%)' }} />
        <div className="max-w-[1200px] mx-auto">
          <Breadcrumb items={[
            { label: 'Home', to: '/' },
            { label: 'Businesses', to: '/businesses' },
            { label: division.name },
          ]} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-6 border" style={{ background: division.lightBg, borderColor: division.borderColor }}>
                <span className="text-xl">{division.icon}</span>
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: division.color }}>{division.name}</span>
              </div>
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-brand-text tracking-tight leading-tight mb-4">
                {division.tagline}
              </h1>
              <p className="text-brand-muted text-lg leading-relaxed mb-6">{division.heroTagline}</p>
              <p className="text-brand-muted leading-relaxed mb-8">{division.longDesc}</p>
              <div className="flex flex-wrap gap-3">
                <Link to={`/products/${division.id}`} className="btn-primary" style={{ background: division.color }}>
                  Browse Products
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </Link>
                <Link to="/contact" className="btn-outline" style={{ borderColor: division.color, color: division.color }}>
                  Enquire Now
                </Link>
              </div>
            </div>
            <div>
              <img src={division.img2 || division.img} alt={division.name} className="w-full rounded-2xl object-cover h-[420px] shadow-[0_24px_64px_rgba(0,0,0,0.12)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Products preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <SectionHead label={`${division.name} Products`} title="Our Product Range" center={false} />
              <Link to={`/products/${division.id}`} className="btn-ghost shrink-0">
                See All Products →
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {division.products.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07}>
                <div className="card card-hover overflow-hidden group">
                  <div className="overflow-hidden h-44">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-brand-text text-base mb-1.5">{p.name}</h3>
                    <p className="text-brand-muted text-xs leading-relaxed mb-3 line-clamp-2">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {p.tags.map(t => (
                        <span key={t} className="text-[10.5px] font-semibold px-2.5 py-1 rounded-full" style={{ background: division.lightBg, color: division.color }}>{t}</span>
                      ))}
                    </div>
                    <div className="text-xs font-bold text-brand-muted">{p.price}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose this division */}
      <section className="py-16 px-4" style={{ background: division.lightBg }}>
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <SectionHead label={`Why ${division.short}`} title={`The ${division.name} Difference`} />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: '✅', title: 'Consistent Quality',    desc: `Every ${division.short.toLowerCase()} product undergoes strict quality checks before leaving our facility.` },
              { icon: '🚚', title: 'Reliable Delivery',     desc: 'Timely delivery with proper packaging to ensure your order arrives in perfect condition.' },
              { icon: '🤝', title: 'Customer Support',      desc: 'Dedicated support for all enquiries, bulk orders and after-purchase assistance.' },
            ].map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 border shadow-card hover:shadow-hover transition-all" style={{ borderColor: division.borderColor }}>
                  <div className="text-2xl mb-3">{w.icon}</div>
                  <h3 className="font-display font-bold text-brand-text text-base mb-2">{w.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other divisions */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <SectionHead label="Also Explore" title="Other SAGAN Divisions" center={false} />
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {otherDivisions.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.06}>
                <Link to={`/businesses/${d.id}`} className="card card-hover p-5 text-center group block">
                  <div className="text-3xl mb-3">{d.icon}</div>
                  <div className="font-display font-bold text-brand-text text-sm mb-1 group-hover:text-blue-600 transition-colors">{d.name}</div>
                  <div className="text-[11px] text-brand-muted">{d.tagline}</div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
