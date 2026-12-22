import { Mail, Phone } from 'lucide-react'
import * as d from './data'

function SocialIcon({ kind }) {
  if (kind === 'facebook') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    )
  }
  if (kind === 'instagram') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (kind === 'linkedin') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    )
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.6 1.9 3.2 3.5 3.5l1.2-1 1.6.7-.3 1.5c-.4.4-1 .5-1.6.4-2.7-.5-5-2.8-5.5-5.5-.1-.6 0-1.2.4-1.6l1.5-.3.7 1.6-1 .7z" />
    </svg>
  )
}

export default function Footer({ url }) {
  const socialLinks = [
    ['Facebook', 'https://www.facebook.com/rishviltd/', 'facebook'],
    ['Instagram', 'https://www.instagram.com/rishviltd/?hl=en', 'instagram'],
    ['Linkedin-in', 'https://www.linkedin.com/company/rishvi-ltd/', 'linkedin'],
    ['Twitter', 'https://x.com/rishviltd', 'twitter'],
  ]

  const quickLinks = [
    ['About Us', '/about-us/'],
    ['Services', '/services/'],
    ['Portfolio', '/portfolio/'],
    ['Blogs', '/blog/'],
    ['Contact Us', '/contact-us/'],
  ]

  const serviceLinks = [
    ['Linnworks Implementation', '/linnworks/'],
    ['Odoo Development', '/odoo-partner/'],
    ['Website Development', '/website-development/'],
    ['Our Documentation', '/docs/'],
  ]

  const legalLinks = [
    ['Privacy Policy', '/privacy-policy/'],
    ['Terms & Conditions', '/terms-conditions/'],
    ['Cookie Policy', '/cookie-policy/'],
    ['Data Processing Agreement', '/data-processing-agreement/'],
  ]

  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <img
            src={d.imgUrl('Rishvi-Logo-Horizontal-White-scaled.png.webp')}
            alt="Rishvi Ltd"
            className="footer-logo"
            loading="lazy"
          />
          <p className="footer-tagline">
            Thank you for visiting our website and we hope it interests you.
          </p>
          <div className="footer-socials">
            {socialLinks.map(([label, href, kind]) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="footer-social-btn"
              >
                <SocialIcon kind={kind} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-list">
            {quickLinks.map(([label, path]) => (
              <li key={label}>
                <a href={url(path)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul className="footer-list">
            {serviceLinks.map(([label, path]) => (
              <li key={label}>
                <a href={url(path)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact-list">
            <li>
              <a href="https://api.whatsapp.com/send/?phone=442080503432">
                <WhatsAppIcon />
                <span>+44 20 8050 3432</span>
              </a>
            </li>
            <li>
              <a href="mailto:info@rishvi.co.uk">
                <Mail size={16} strokeWidth={2} aria-hidden="true" />
                <span>info@rishvi.co.uk</span>
              </a>
            </li>
            <li>
              <a href="tel:02080503432">
                <Phone size={16} strokeWidth={2} aria-hidden="true" />
                <span>02080503432</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-badges">
          <img
            src={d.imgUrl('white-certified-partner-logo-1536x1536-1.png.webp')}
            alt="Certified partner"
            className="footer-badge-shield"
            loading="lazy"
          />
          <div className="footer-badge-odoo-card">
            <img
              src={d.imgUrl('odoo_learning_partner_rgb.png.webp')}
              alt="Odoo Learning Partner"
              className="footer-badge-odoo"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap footer-legal-bar">
          <span className="footer-copy">
            © Copyright 2026 Rishvi LTD, All Rights Reserved.
          </span>
          <div className="footer-legal-links" aria-label="Legal">
            {legalLinks.map(([label, path]) => (
              <a key={label} href={url(path)}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
