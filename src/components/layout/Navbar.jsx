import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { DIVISIONS } from '../../data/divisions'
import { useScrolled } from '../../hooks'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const scrolled = useScrolled(40)
  const location = useLocation()
  const isHome = location.pathname === '/'

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); setMegaOpen(false) }, [location])

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  const navLinks = [
    { label: 'Home',       to: '/' },
    { label: 'About',      to: '/about' },
    { label: 'Businesses', to: '/businesses', hasMega: true },
    { label: 'Products',   to: '/products' },
    { label: 'Contact',    to: '/contact' },
  ]

  return (
    <>
      {/* ── MAIN NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-white/95 backdrop-blur-xl border-b border-brand-border shadow-sm'
            : isHome ? 'bg-transparent' : 'bg-white/95 backdrop-blur-xl border-b border-brand-border'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 lg:h-[56px]">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
              <div className="w-8 h-8 lg:w-9 lg:h-9 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="font-display font-bold text-white text-lg leading-none">S</span>
              </div>
              <div>
                <div className="font-display font-bold text-brand-text text-base leading-tight">SAGAN</div>
                <div className="text-[9px] font-bold tracking-[0.14em] text-brand-muted uppercase leading-none">Group</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) =>
                link.hasMega ? (
                  <div
                    key={link.to}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <Link
                      to={link.to}
                      className={`nav-link flex items-center gap-1 ${isActive(link.to) ? 'active text-blue-600' : ''}`}
                    >
                      {link.label}
                      <svg className={`w-3 h-3 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </Link>
                    {/* Mega dropdown */}
                    {megaOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                        <div className="bg-white/98 backdrop-blur-xl border border-brand-border rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-5 min-w-[480px] grid grid-cols-2 gap-2">
                          {DIVISIONS.map((d) => (
                            <Link
                              key={d.id}
                              to={`/businesses/${d.id}`}
                              className="flex items-center gap-3 p-3 rounded-xl hover:bg-brand-bg transition-colors group"
                            >
                              <span className="text-xl w-8 text-center">{d.icon}</span>
                              <div>
                                <div className="text-sm font-semibold text-brand-text group-hover:text-blue-600 transition-colors">{d.name}</div>
                                <div className="text-xs text-brand-muted">{d.tagline}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`nav-link ${isActive(link.to) ? 'active text-blue-600' : ''}`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <Link to="/contact" className="hidden lg:inline-flex btn-primary !py-2.5 !px-5 text-[13px]">
                Get in Touch
              </Link>
              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] focus:outline-none"
                aria-label="Toggle menu"
              >
                <span className={`block h-[2px] w-5 bg-brand-text rounded-full transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`block h-[2px] bg-brand-text rounded-full transition-all duration-300 ${mobileOpen ? 'w-0 opacity-0' : 'w-5'}`} />
                <span className={`block h-[2px] w-5 bg-brand-text rounded-full transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── MOBILE MENU ── */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-300 ease-in-out lg:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex-1 overflow-y-auto pt-20 px-6 pb-8">
          <nav className="flex flex-col">
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-display text-3xl font-bold py-4 border-b border-gray-100 transition-colors ${
                  isActive(link.to) ? 'text-blue-600' : 'text-brand-text hover:text-blue-600'
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Division links in mobile */}
          <div className="mt-8">
            <div className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-4">Our Divisions</div>
            <div className="grid grid-cols-2 gap-3">
              {DIVISIONS.map((d) => (
                <Link
                  key={d.id}
                  to={`/businesses/${d.id}`}
                  className="flex items-center gap-2.5 p-3 bg-brand-bg rounded-xl hover:bg-blue-50 transition-colors"
                >
                  <span className="text-lg">{d.icon}</span>
                  <div className="text-xs font-semibold text-brand-text leading-tight">{d.short}</div>
                </Link>
              ))}
            </div>
          </div>

          <Link to="/contact" className="btn-primary mt-8 justify-center w-full">
            Get in Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  )
}
