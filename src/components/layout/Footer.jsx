import { Link } from 'react-router-dom'
import { DIVISIONS } from '../../data/divisions'

const FOOTER_LINKS = {
  'Businesses': DIVISIONS.map(d => ({ label: d.name, to: `/businesses/${d.id}` })),
  'Products': DIVISIONS.map(d => ({ label: d.short, to: `/products/${d.id}` })),
  'Company': [
    { label: 'About SAGAN Group', to: '/about' },
    { label: 'Our Story',         to: '/about' },
    { label: 'Leadership Team',   to: '/about' },
    { label: 'Careers',           to: '/contact' },
    { label: 'News & Updates',    to: '/about' },
  ],
  'Connect': [
    { label: 'Contact Us',          to: '/contact' },
    { label: 'Dealership Enquiry',  to: '/contact' },
    { label: 'Bulk Orders',         to: '/contact' },
    { label: 'Event Booking',       to: '/contact' },
    { label: 'Franchise Info',      to: '/contact' },
  ],
}

const SOCIAL = [
  { label: 'FB', title: 'Facebook',  href: '#' },
  { label: 'TW', title: 'Twitter',   href: '#' },
  { label: 'IG', title: 'Instagram', href: '#' },
  { label: 'LI', title: 'LinkedIn',  href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-400">
      {/* Division banner */}
      <div className="border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {DIVISIONS.map((d) => (
              <Link
                key={d.id}
                to={`/businesses/${d.id}`}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-all duration-200 group text-center"
              >
                <span className="text-2xl">{d.icon}</span>
                <div className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors leading-tight">{d.name}</div>
                <div className="text-[10px] text-slate-500 group-hover:text-slate-400 transition-colors">{d.tagline}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-16">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="font-display font-bold text-white text-lg leading-none">S</span>
              </div>
              <div>
                <div className="font-display font-bold text-white text-base leading-tight">SAGAN Group</div>
                <div className="text-[9px] font-bold tracking-[0.14em] text-slate-500 uppercase">Trusted Since 2000</div>
              </div>
            </Link>
            <p className="text-[13.5px] leading-relaxed text-slate-500 mb-6 max-w-xs">
              A diversified business group delivering quality across dairy, foods, confectionery, hospitality and garments across India.
            </p>
            {/* Social */}
            <div className="flex gap-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  title={s.title}
                  className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-200"
                >
                  {s.label}
                </a>
              ))}
            </div>

            {/* Contact info */}
            <div className="mt-8 space-y-3">
              {[
                { icon: '📍', text: 'SAGAN Complex, Karwi, Chitrkoot, Uttar Pradesh – 210209' },
                { icon: '📞', text: '+91 7317303692' },
                { icon: '📧', text: 'info@sagangroup.in' },
              ].map((c) => (
                <div key={c.text} className="flex items-start gap-2.5">
                  <span className="text-sm mt-0.5">{c.icon}</span>
                  <span className="text-[13px] text-slate-500 leading-relaxed">{c.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="lg:col-span-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-5">{title}</div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13.5px] text-slate-500 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12.5px] text-slate-600 text-center sm:text-left">
            © {new Date().getFullYear()} SAGAN Group. All rights reserved.
          </p>
          <div className="flex items-center gap-5 flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Sitemap'].map((l) => (
              <a key={l} href="#" className="text-[12.5px] text-slate-600 hover:text-slate-400 transition-colors duration-200">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
