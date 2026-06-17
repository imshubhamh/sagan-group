import { useReveal, useCounter } from '../../hooks'
import { Link } from 'react-router-dom'

/* ── Reveal wrapper with stagger delay ── */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}

/* ── Animated counter ── */
export function Counter({ target, suffix = '' }) {
  const { count, ref } = useCounter(target)
  return <span ref={ref}>{count}{suffix}</span>
}

/* ── Section overline label ── */
export function SectionLabel({ children, center = false }) {
  return (
    <div className={`section-label ${center ? 'justify-center' : ''}`}>
      {children}
    </div>
  )
}

/* ── Section heading group ── */
export function SectionHead({ label, title, subtitle, center = true }) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
      <SectionLabel center={center}>{label}</SectionLabel>
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text tracking-tight leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-brand-muted text-base md:text-lg leading-relaxed ${center ? 'max-w-xl mx-auto' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

/* ── Product/tag pill ── */
export function TagPill({ children, color, bg }) {
  return (
    <span
      className="tag-pill text-xs font-semibold"
      style={{ background: bg, color }}
    >
      {children}
    </span>
  )
}

/* ── Star rating ── */
export function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  )
}

/* ── Arrow icon ── */
export function Arrow({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

/* ── Breadcrumb ── */
export function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-brand-muted mb-6 flex-wrap">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="text-brand-border">›</span>}
          {item.to ? (
            <Link to={item.to} className="hover:text-blue-600 transition-colors">{item.label}</Link>
          ) : (
            <span className="text-brand-text font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

/* ── Page hero banner ── */
export function PageHero({ label, title, subtitle, bg = 'from-blue-50 to-white', children }) {
  return (
    <section className={`bg-gradient-to-b ${bg} pt-32 pb-16 px-4`}>
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-float-up opacity-0" style={{ animationFillMode: 'forwards' }}>
          <SectionLabel center>{label}</SectionLabel>
        </div>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text tracking-tight leading-tight mb-6 animate-float-up opacity-0 delay-100" style={{ animationFillMode: 'forwards' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-brand-muted text-lg md:text-xl leading-relaxed max-w-2xl mx-auto animate-float-up opacity-0 delay-200" style={{ animationFillMode: 'forwards' }}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="mt-8 animate-float-up opacity-0 delay-300" style={{ animationFillMode: 'forwards' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Contact info row ── */
export function ContactRow({ icon, label, value }) {
  return (
    <div className="flex gap-4 items-start">
      <span className="text-xl mt-0.5 flex-shrink-0">{icon}</span>
      <div>
        <div className="text-xs font-bold text-brand-muted uppercase tracking-widest mb-1">{label}</div>
        <div className="text-sm text-brand-text leading-relaxed">{value}</div>
      </div>
    </div>
  )
}
