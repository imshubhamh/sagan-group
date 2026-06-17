import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { DIVISIONS } from '../data/divisions'
import { Reveal, SectionHead, PageHero } from '../components/ui'

export default function BusinessesPage() {
  useEffect(() => { document.title = 'Our Businesses – SAGAN Group' }, [])

  return (
    <>
      <PageHero
        label="Our Divisions"
        title="Five Businesses. One Mission."
        subtitle="Each SAGAN division is a leader in its category, powered by shared values of quality, trust and community service."
        bg="from-slate-50 to-white"
      >
        <div className="flex flex-wrap gap-3 justify-center mt-4">
          {DIVISIONS.map(d => (
            <a key={d.id} href={`#${d.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:-translate-y-0.5"
              style={{ background: d.lightBg, color: d.color, borderColor: d.borderColor }}>
              {d.icon} {d.short}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Division sections */}
      <div className="bg-white">
        {DIVISIONS.map((d, i) => (
          <section key={d.id} id={d.id} className={`py-20 px-4 ${i % 2 === 1 ? 'bg-brand-bg' : 'bg-white'}`}>
            <div className="max-w-[1200px] mx-auto">
              <Reveal>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-center ${i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Content */}
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-5" style={{ background: d.lightBg }}>
                      <span className="text-lg">{d.icon}</span>
                      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: d.color }}>{d.short}</span>
                    </div>
                    <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-text tracking-tight leading-tight mb-3">
                      {d.name}
                    </h2>
                    <p className="text-base font-semibold mb-5" style={{ color: d.color }}>{d.tagline}</p>
                    <p className="text-brand-muted leading-relaxed mb-6 text-base">{d.longDesc}</p>
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {d.products.map(p => (
                        <div key={p.name} className="flex items-center gap-2.5 px-4 py-3 rounded-xl" style={{ background: d.lightBg }}>
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                          <span className="text-xs font-semibold" style={{ color: d.color }}>{p.name}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link to={`/products/${d.id}`} className="btn-primary" style={{ background: d.color }}>
                        View All Products
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                      </Link>
                      <Link to="/contact" className="btn-ghost">
                        Enquire Now →
                      </Link>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <img src={d.img} alt={d.name} className="w-full rounded-2xl object-cover h-[400px] shadow-[0_20px_60px_rgba(0,0,0,0.10)]" />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="py-16 px-4 bg-blue-600">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold text-white mb-4">Interested in a Partnership?</h2>
            <p className="text-blue-100 mb-7 leading-relaxed">Reach out to discuss dealerships, bulk orders, franchise opportunities and more.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-8 py-3.5 rounded-lg hover:bg-blue-50 transition-colors">
              Contact Us →
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
