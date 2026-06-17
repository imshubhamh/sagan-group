import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui'
import ContactSection from '../components/sections/ContactSection'

export function ContactPage() {
  useEffect(() => { document.title = 'Contact Us – SAGAN Group' }, [])
  return (
    <>
      <PageHero
        label="Contact"
        title="We'd Love to Hear From You"
        subtitle="Reach out for business enquiries, partnerships, bulk orders, event bookings or any questions."
        bg="from-blue-50 to-white"
      />
      <ContactSection standalone />
    </>
  )
}

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-brand-bg">
      <div className="text-center max-w-md">
        <div className="font-display text-8xl font-bold text-blue-600 mb-4">404</div>
        <h1 className="font-display text-3xl font-bold text-brand-text mb-4">Page Not Found</h1>
        <p className="text-brand-muted mb-8 leading-relaxed">The page you are looking for doesn't exist or has been moved.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/" className="btn-primary">Back to Home</Link>
          <Link to="/contact" className="btn-outline">Contact Us</Link>
        </div>
      </div>
    </div>
  )
}
