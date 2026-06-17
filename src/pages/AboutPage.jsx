import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { IMAGES } from '../data/divisions'
import { Reveal, Counter, SectionHead, PageHero } from '../components/ui'
import { WhyUsSection, StatsSection, TestimonialsSection } from '../components/sections/HomeSections'

const TIMELINE = [
  { year: '2000', event: 'SAGAN Dairy Founded', desc: 'Shri Rajendra Agarwal launches SAGAN Dairy in Jaipur, supplying fresh milk to local communities.' },
  { year: '2004', event: 'SAGAN Sweets Opens', desc: 'Expanding into confectionery, SAGAN Sweets begins crafting traditional Indian mithai and bakery products.' },
  { year: '2008', event: 'SAGAN Foods Launched', desc: 'Cold-pressed mustard oil, atta and spices bring kitchen essentials under the SAGAN quality promise.' },
  { year: '2013', event: 'SAGAN Guest House', desc: 'Entering hospitality, SAGAN Guest House opens in Jaipur with rooms and a premium banquet facility.' },
  { year: '2018', event: 'SAGAN Garments', desc: 'The fifth division launches, offering ready-to-wear fashion and institutional uniforms across Pryagraj.' },
  { year: '2024', event: 'Pan-India Expansion', desc: 'SAGAN Group now serves 8 states with 500+ employees and 50,000+ satisfied customers.' },
]

const LEADERS = [
  { name: 'Shri Rajendra Agarwal', role: 'Founder & Chairman', img: IMAGES.t1, bio: 'Founded SAGAN in 2000 with a vision to deliver quality products to every household in India.' },
  { name: 'Ankit Agarwal', role: 'Managing Director', img: IMAGES.t2, bio: 'Leads strategy and expansion for the group, overseeing all five divisions and new business development.' },
  { name: 'Pooja Sharma', role: 'Director – Operations', img: IMAGES.t3, bio: 'Manages supply chain, logistics and quality assurance across all SAGAN divisions.' },
]

export default function AboutPage() {
  useEffect(() => { document.title = 'About – SAGAN Group' }, [])

  return (
    <>
      <PageHero
        label="Our Story"
        title="About SAGAN Group"
        subtitle="A journey of trust, quality and community — from a single dairy unit to a multi-division enterprise serving millions across India."
        bg="from-blue-50 to-white"
      >
        <div className="flex flex-wrap gap-3 justify-center mt-2">
          <Link to="/businesses" className="btn-primary">Explore Our Businesses</Link>
          <Link to="/contact" className="btn-outline">Get in Touch</Link>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <div className="section-label">The SAGAN Story</div>
                <h2 className="font-display text-4xl font-bold text-brand-text tracking-tight leading-tight mb-6">
                  From One Dairy to Five Thriving Divisions
                </h2>
                <p className="text-brand-muted text-base leading-relaxed mb-5">
                  Founded in 2000 by Mr. Shubham Singh, Pryagraj, SAGAN Group began as a small dairy operation supplying fresh milk to local communities. What started as a family-run venture quickly grew into a trusted name in the region.
                </p>
                <p className="text-brand-muted text-base leading-relaxed mb-5">
                  Over the years, recognising the diverse needs of our customers, we expanded into sweets and bakery, essential foods, hospitality and garments — each division carefully built on the same principles that made SAGAN Dairy a success.
                </p>
                <p className="text-brand-muted text-base leading-relaxed mb-8">
                  Today, SAGAN Group employs over 500 people, serves customers across 8 Indian states, and proudly supports hundreds of local farmers, suppliers and small businesses in our supply chain.
                </p>
                <div className="grid grid-cols-3 gap-6">
                  {[{ n: '25+', l: 'Years' }, { n: '8', l: 'States' }, { n: '500+', l: 'Employees' }].map(s => (
                    <div key={s.l}>
                      <div className="font-display text-3xl font-bold text-blue-600">{s.n}</div>
                      <div className="text-xs font-semibold text-brand-muted uppercase tracking-wider mt-1">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative">
                <img src={IMAGES.hero} alt="SAGAN Group" className="w-full rounded-2xl object-cover h-[420px]" />
                <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-brand-border">
                  <div className="font-display text-3xl font-bold text-brand-text"><Counter target={50} suffix="K+" /></div>
                  <div className="text-xs text-brand-muted font-semibold mt-0.5">Happy Customers</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-4 bg-brand-bg">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <SectionHead label="Our Values" title="What We Stand For" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '🌿', v: 'Purity',         d: 'Never compromise on quality or purity — in our products, processes or promises.' },
              { icon: '🤝', v: 'Trust',           d: 'Build long-term relationships with customers, farmers and partners through honesty.' },
              { icon: '🌱', v: 'Growth',          d: 'Grow sustainably — with our customers, communities and employees.' },
              { icon: '♻️', v: 'Responsibility',  d: 'Act with respect for the environment, society and all our stakeholders.' },
            ].map((val, i) => (
              <Reveal key={val.v} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 border border-brand-border hover:border-blue-200 hover:shadow-hover transition-all duration-300 text-center">
                  <div className="text-3xl mb-4">{val.icon}</div>
                  <h3 className="font-display text-lg font-bold text-brand-text mb-3">{val.v}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{val.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-[900px] mx-auto">
          <Reveal>
            <SectionHead label="Our Journey" title="Milestones That Shaped SAGAN" />
          </Reveal>
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-brand-border -translate-x-1/2 hidden sm:block" />
            <div className="space-y-10">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.07}>
                  <div className={`flex gap-8 items-start ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'}`}>
                      <div className="bg-white border border-brand-border rounded-2xl p-5 shadow-card hover:shadow-hover hover:border-blue-200 transition-all">
                        <div className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full mb-3">{t.year}</div>
                        <h4 className="font-display text-lg font-bold text-brand-text mb-2">{t.event}</h4>
                        <p className="text-brand-muted text-sm leading-relaxed">{t.desc}</p>
                      </div>
                    </div>
                    <div className="hidden sm:flex w-4 h-4 rounded-full bg-blue-600 border-4 border-blue-100 mt-5 flex-shrink-0 relative z-10" />
                    <div className="flex-1 hidden sm:block" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 px-4 bg-brand-bg">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <SectionHead label="Leadership" title="The People Behind SAGAN" subtitle="Our experienced leadership team drives growth, quality and innovation across all five divisions." />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {LEADERS.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.08}>
                <div className="bg-white rounded-2xl border border-brand-border p-6 text-center hover:shadow-hover hover:border-blue-200 transition-all duration-300">
                  <img src={l.img} alt={l.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-blue-100" />
                  <h4 className="font-display font-bold text-brand-text text-base">{l.name}</h4>
                  <div className="text-xs font-semibold text-blue-600 mb-3">{l.role}</div>
                  <p className="text-brand-muted text-xs leading-relaxed">{l.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyUsSection />
      <StatsSection />
      <TestimonialsSection />
    </>
  )
}
