import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { DIVISIONS } from '../data/divisions'
import { Reveal, Breadcrumb, Stars } from '../components/ui'
import ContactSection from '../components/sections/ContactSection'

export default function ProductDetailPage() {
  const { divisionId } = useParams()
  const [selected, setSelected] = useState(null)
  const division = DIVISIONS.find(d => d.id === divisionId)

  useEffect(() => {
    if (division) {
      document.title = `${division.name} Products – SAGAN Group`
      setSelected(division.products[0])
      window.scrollTo({ top: 0 })
    }
  }, [divisionId])

  if (!division) return <Navigate to="/products" replace />

  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-0 px-4 relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${division.lightBg} 0%, #ffffff 70%)` }}>
        <div className="max-w-[1200px] mx-auto pb-12">
          <Breadcrumb items={[
            { label: 'Home', to: '/' },
            { label: 'Products', to: '/products' },
            { label: division.name },
          ]} />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 border text-xs font-bold uppercase tracking-widest" style={{ background: division.lightBg, borderColor: division.borderColor, color: division.color }}>
                {division.icon} {division.name}
              </div>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-brand-text tracking-tight leading-tight mb-3">
                {division.name} Products
              </h1>
              <p className="text-brand-muted text-base max-w-xl">{division.heroTagline}</p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link to={`/businesses/${division.id}`} className="btn-outline !py-2.5 text-xs" style={{ borderColor: division.color, color: division.color }}>
                About {division.short}
              </Link>
              <Link to="/contact" className="btn-primary !py-2.5 text-xs" style={{ background: division.color }}>
                Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Division tabs if needed */}
        <div className="border-t border-brand-border bg-white/60 backdrop-blur-sm">
          <div className="max-w-[1200px] mx-auto px-0">
            <div className="flex overflow-x-auto">
              {DIVISIONS.map(d => (
                <Link
                  key={d.id}
                  to={`/products/${d.id}`}
                  className={`flex-shrink-0 flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-all ${d.id === divisionId ? 'border-current' : 'border-transparent text-brand-muted hover:text-brand-text'}`}
                  style={d.id === divisionId ? { color: d.color, borderColor: d.color } : {}}
                >
                  <span>{d.icon}</span>
                  <span className="hidden sm:inline">{d.short}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product viewer */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product list */}
            <div className="lg:col-span-1 space-y-3">
              <h2 className="font-display text-lg font-bold text-brand-text mb-4">All Products</h2>
              {division.products.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.05}>
                  <button
                    onClick={() => setSelected(p)}
                    className={`w-full text-left flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 ${
                      selected?.name === p.name
                        ? 'border-current shadow-sm'
                        : 'border-brand-border hover:border-gray-300 hover:shadow-sm'
                    }`}
                    style={selected?.name === p.name ? { borderColor: division.color, background: division.lightBg } : {}}
                  >
                    <img src={p.img} alt={p.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-brand-text truncate">{p.name}</div>
                      <div className="text-xs text-brand-muted mt-0.5">{p.price}</div>
                    </div>
                    {selected?.name === p.name && (
                      <span className="ml-auto w-2 h-2 rounded-full flex-shrink-0" style={{ background: division.color }} />
                    )}
                  </button>
                </Reveal>
              ))}
            </div>

            {/* Product detail */}
            {selected && (
              <div className="lg:col-span-2">
                <div className="card overflow-hidden">
                  <div className="relative overflow-hidden h-64 sm:h-80">
                    <img src={selected.img} alt={selected.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <Stars count={5} />
                    </div>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="font-display text-2xl font-bold text-brand-text">{selected.name}</h3>
                      <div className="text-sm font-bold shrink-0 px-3 py-1.5 rounded-full" style={{ background: division.lightBg, color: division.color }}>
                        {selected.price}
                      </div>
                    </div>
                    <p className="text-brand-muted leading-relaxed mb-6">{selected.desc}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selected.tags.map(t => (
                        <span key={t} className="tag-pill" style={{ background: division.lightBg, color: division.color }}>
                          <span>✓</span> {t}
                        </span>
                      ))}
                    </div>

                    {/* Info grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 p-4 rounded-xl" style={{ background: division.lightBg }}>
                      {[
                        { label: 'Division', value: division.name },
                        { label: 'Category', value: division.short },
                        { label: 'Availability', value: 'In Stock' },
                        { label: 'Packaging', value: 'Multiple Sizes' },
                        { label: 'Min Order', value: 'No Minimum' },
                        { label: 'Delivery', value: '24–48 hours' },
                      ].map(info => (
                        <div key={info.label}>
                          <div className="text-[10.5px] font-bold uppercase tracking-wider text-brand-muted mb-1">{info.label}</div>
                          <div className="text-sm font-semibold text-brand-text">{info.value}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link to="/contact" className="btn-primary flex-1 sm:flex-none justify-center" style={{ background: division.color }}>
                        Enquire / Order
                      </Link>
                      <button className="btn-outline flex-1 sm:flex-none justify-center" style={{ borderColor: division.color, color: division.color }}>
                        Download Brochure
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* All products grid */}
      <section className="py-16 px-4 bg-brand-bg">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-8">Full Product Catalogue</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {division.products.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <div
                  id={p.name.toLowerCase().replace(/\s+/g, '-')}
                  className="card card-hover group overflow-hidden"
                  onClick={() => { setSelected(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="overflow-hidden h-48">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-display font-bold text-brand-text text-base leading-tight">{p.name}</h3>
                      <span className="text-xs font-bold shrink-0 mt-0.5" style={{ color: division.color }}>{p.price}</span>
                    </div>
                    <p className="text-brand-muted text-sm leading-relaxed mb-4 line-clamp-2">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.tags.map(t => (
                        <span key={t} className="text-[10.5px] font-semibold px-2.5 py-1 rounded-full" style={{ background: division.lightBg, color: division.color }}>{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: division.color }}>
                      View Details
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other divisions cross-sell */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">Explore Other Divisions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {DIVISIONS.filter(d => d.id !== divisionId).map((d, i) => (
              <Reveal key={d.id} delay={i * 0.06}>
                <Link to={`/products/${d.id}`} className="card card-hover p-5 text-center group block">
                  <div className="text-3xl mb-3">{d.icon}</div>
                  <div className="font-display font-bold text-sm text-brand-text group-hover:text-blue-600 transition-colors mb-1">{d.short}</div>
                  <div className="text-[11px] text-brand-muted">{d.products.length} products</div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
