import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { DIVISIONS } from '../data/divisions'
import { Reveal, SectionHead, PageHero } from '../components/ui'

export default function ProductsPage() {
  const [activeDiv, setActiveDiv] = useState('all')
  useEffect(() => { document.title = 'Products – SAGAN Group' }, [])

  const visibleDivisions = activeDiv === 'all'
    ? DIVISIONS
    : DIVISIONS.filter(d => d.id === activeDiv)

  return (
    <>
      <PageHero
        label="Our Products"
        title="Complete Product Range"
        subtitle="From farm-fresh dairy to everyday kitchen essentials — explore the complete SAGAN product catalogue across all five divisions."
        bg="from-green-50 to-white"
      />

      {/* Filter tabs */}
      <section className="sticky top-14 z-30 bg-white border-b border-brand-border shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex gap-1.5 py-3 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setActiveDiv('all')}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeDiv === 'all' ? 'bg-blue-600 text-white' : 'bg-brand-bg text-brand-muted hover:text-brand-text'}`}
            >
              All Products
            </button>
            {DIVISIONS.map(d => (
              <button
                key={d.id}
                onClick={() => setActiveDiv(d.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeDiv === d.id ? 'text-white' : 'bg-brand-bg text-brand-muted hover:text-brand-text'}`}
                style={activeDiv === d.id ? { background: d.color } : {}}
              >
                {d.icon} {d.short}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product sections */}
      <div className="bg-white">
        {visibleDivisions.map((d, di) => (
          <section key={d.id} id={d.id} className={`py-16 px-4 ${di % 2 === 1 ? 'bg-brand-bg' : 'bg-white'}`}>
            <div className="max-w-[1200px] mx-auto">
              <Reveal>
                <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{d.icon}</span>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-brand-text">{d.name}</h2>
                        <p className="text-sm font-semibold" style={{ color: d.color }}>{d.tagline}</p>
                      </div>
                    </div>
                    <p className="text-brand-muted text-sm max-w-xl">{d.desc}</p>
                  </div>
                  <Link to={`/products/${d.id}`} className="btn-outline shrink-0 !py-2.5 text-xs" style={{ borderColor: d.color, color: d.color }}>
                    View Full Range →
                  </Link>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                {d.products.map((p, i) => (
                  <Reveal key={p.name} delay={i * 0.06}>
                    <Link to={`/products/${d.id}#${p.name.toLowerCase().replace(/\s+/g, '-')}`} className="card group block hover:border-opacity-60 transition-all duration-300" style={{ borderColor: 'transparent' }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = d.color + '40'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}>
                      <div className="overflow-hidden aspect-square">
                        <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-brand-text text-sm mb-1 leading-tight">{p.name}</h3>
                        <p className="text-brand-muted text-[11px] leading-relaxed mb-2 line-clamp-2">{p.desc}</p>
                        <div className="text-xs font-bold" style={{ color: d.color }}>{p.price}</div>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Enquiry CTA */}
      <section className="py-16 px-4 bg-brand-text">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold text-white mb-4">Looking for Bulk Orders?</h2>
            <p className="text-slate-400 mb-7 leading-relaxed">We supply to retailers, wholesalers, restaurants, schools and institutions. Special pricing available for bulk orders.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-8 py-3.5 rounded-lg hover:bg-blue-700 transition-colors">
              Request Bulk Pricing →
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
