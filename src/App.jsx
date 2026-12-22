import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Hero from './Hero'
import FeaturedServices from './FeaturedServices'
import AboutUs from './AboutUs'
import ClientsAndStats from './ClientsAndStats'
import useAnimations from './useAnimations'
import * as d from './data'

const url = h => /^(http|mailto|tel)/.test(h) ? h : d.site + h
const Img = ({ f, alt = '', ...r }) => <img src={d.up + f} alt={alt} loading="lazy" {...r} />
const Btn = ({ to, children }) => <a className="btn" href={url(to)}>{children}</a>
const Title = ({ small, children, sub }) => <div className="title head">{small && <p className="kicker">{small}</p>}<h2>{children}</h2>{sub && <p>{sub}</p>}</div>
const Links = ({ list }) => list.map(([t, h]) => <a key={t} href={url(h)}>{t}</a>)

function Header({ heroRef }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const updateHeader = () => {
      const heroEl = heroRef.current
      if (!heroEl) {
        setSolid(scrollY > 60)
        return
      }
      // Transition to solid header once the hero scrolls past the sticky bar
      setSolid(heroEl.getBoundingClientRect().bottom <= 84)
    }
    updateHeader()
    addEventListener('scroll', updateHeader, { passive: true })
    addEventListener('resize', updateHeader, { passive: true })
    return () => {
      removeEventListener('scroll', updateHeader)
      removeEventListener('resize', updateHeader)
    }
  }, [heroRef])
  const headerClass = [
    solid ? 'stuck' : 'over-hero',
    open ? 'menu-open' : '',
  ].filter(Boolean).join(' ')
  return <header className={headerClass}><div className="wrap bar">
    <a href="#top"><img src="/logo.png" alt="Rishvi Hyper Commerce" width="150" height="43" /></a>
    <button className="toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'open' : ''}>
      {d.menu.map(([t, h, sub]) => <div className="item" key={t}><a href={url(h)}>{t}</a>{sub && <div className="drop"><Links list={sub} /></div>}</div>)}
      <Btn to="/linnworks-technical-support/">Support</Btn>
    </nav>
  </div></header>
}

export default function App() {
  const root = useRef(null)
  const heroRef = useRef(null)
  const [tab, setTab] = useState('Frontend')
  useAnimations(root)
  return <div ref={root} id="top">
    <div className="network"><div className="wrap"><span>Explore More Across Our Network</span>{d.network.map(([n, h, f]) => <a key={n} href={h}><Img f={f} alt={n} /></a>)}<a href={url('/linnacademy-2025/')}>Discover Us at Linnacademy</a></div></div>
    <Header heroRef={heroRef} />
    <i className="progress" aria-hidden="true" />
    <main>
      <Hero ref={heroRef} url={url} />

      <FeaturedServices url={url} />

      <AboutUs url={url} />

      <ClientsAndStats />

      <section><div className="wrap split">
        <div className="frame head"><Img f="photo-1758873268364-15bef4162221.jpg.webp" alt="Two colleagues working together on a laptop" /></div>
        <div><Title small="Help of the following FAQ’s">Who Love To Work Together</Title>{d.faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="tint"><div className="wrap split">
        <div className="head"><p className="kicker">Who we are</p><h2>Linnworks Certified Partner</h2><p>Rishvi Ltd is proud to be recognized as a Linnworks Certified Partner, demonstrating our expertise and commitment to excellence in providing tailored solutions for Linnworks users.</p><Btn to="/linnworks/">Linnwork App</Btn></div>
        <div className="head"><Img f="2024/08/Linnworks-Certified-Partner-Certificate-340x240-1.png.webp" alt="Certificate" className="cert" /></div>
      </div></section>

      <section><div className="wrap split">
        <div className="head"><Img f="9138d2_05c1b6701b7b4277a30a1bfc8b2ce527mv2-1.webp" alt="ISO Certified" className="cert" /></div>
        <div className="head"><p className="kicker">We Are ISO/IEC 27001:2022 Certified</p><h2>Internationally recognized for Information Security and Data Protection</h2>
          <p>RISHVI LTD has successfully achieved the ISO/IEC 27001:2022 certification the world’s leading standard for Information Security Management Systems (ISMS). This certification demonstrates our strong commitment to protecting data, reducing risks, and ensuring complete confidentiality, integrity, and availability of information.</p>
          <p>As a trusted technology and software development provider, we follow strict security protocols across all operations, guaranteeing safe and reliable service experiences for our clients globally.</p></div>
      </div></section>

      <section className="tint"><div className="wrap">
        <Title small="Testimonials" sub="Read what our clients have to say about their experience and success with us.">What Our Customers Say About Us</Title>
        <div className="quotes stagger">{d.quotes.map(([n, q]) => <figure className="card" key={n}><p>{q}</p><figcaption>{n}</figcaption></figure>)}</div>
      </div></section>

      <section><div className="wrap">
        <Title small="Technologies" sub="Building secure, scalable and high-performance digital solutions.">Technologies we use</Title>
        <div className="tabs">{Object.keys(d.tech).map(k => <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)}>{k}</button>)}</div>
        <div className="logos">{d.tech[tab].map(([n, f]) => <div key={n}><Img f={f} alt={n} /></div>)}</div>
      </div></section>

      <section className="tint"><div className="wrap">
        <Title small="Our Latest Update" sub="Stay updated with the latest news and insights from our industry and beyond.">Read Our Latest News</Title>
        <div className="news stagger">{d.news.map(([t, x, s]) => <a className="card" key={s} href={url(`/linnworks/${s}/`)}><h3>{t}</h3><p>{x}</p><span>Read More</span></a>)}</div>
      </div></section>

      <section><div className="wrap">
        <Title small="Certification" sub="Committed to excellence through certified processes and validated performance.">Quality Standards & Accreditations</Title>
        <div className="grid two stagger">
          <div className="card"><Img f="9138d2_05c1b6701b7b4277a30a1bfc8b2ce527mv2-1.webp" alt="ISO Certified" className="badge" /><p>We are ISO/IEC 27001:2022 certified, ensuring world-class information security management.</p></div>
          <div className="card"><Img f="CMMI-3-scaled.webp" alt="CMMI Level 3" className="badge" /><p>We are a CMMI Level 3 certified organization, committed to continuous process improvement and quality delivery.</p></div>
        </div>
        <div className="cta head"><i className="orb" aria-hidden="true" /><h2>Our experts can guide you on what's best for Your Business' Growth!</h2><Btn to="/contact-us/">Get in Touch</Btn></div>
      </div></section>
    </main>
    <footer><div className="wrap grid four">
      <div><Img f="Rishvi-Logo-Horizontal-White-scaled.png.webp" alt="Rishvi Ltd" className="flogo" /><p>Thank you for visiting our website and we hope it interests you.</p><Links list={[['Facebook','https://www.facebook.com/rishviltd/'],['Instagram','https://www.instagram.com/rishviltd/?hl=en'],['Linkedin-in','https://www.linkedin.com/company/rishvi-ltd/'],['Twitter','https://x.com/rishviltd']]} /></div>
      <div><h4>Quick Links</h4><Links list={[['About Us','/about-us/'],['Services','/services/'],['Portfolio','/portfolio/'],['Blogs','/blog/'],['Contact Us','/contact-us/']]} /></div>
      <div><h4>Services</h4><Links list={[['Linnworks Implementation','/linnworks/'],['Odoo Development','/odoo-partner/'],['Website Development','/website-development/'],['Our Documentation','/docs/']]} /></div>
      <div><h4>Contact Us</h4><Links list={[['+44 20 8050 3432','https://api.whatsapp.com/send/?phone=442080503432'],['info@rishvi.co.uk','mailto:info@rishvi.co.uk'],['02080503432','tel:02080503432']]} />
        <Img f="white-certified-partner-logo-1536x1536-1.png.webp" alt="Certified partner" className="badge" /><Img f="odoo_learning_partner_rgb.png.webp" alt="Odoo Learning Partner" className="badge" /></div>
    </div>
    <div className="wrap legal"><span>© Copyright 2026 Rishvi LTD, All Rights Reserved.</span><Links list={[['Privacy Policy','/privacy-policy/'],['Terms & Conditions','/terms-conditions/'],['Cookie Policy','/cookie-policy/'],['Data Processing Agreement','/data-processing-agreement/']]} /></div></footer>
  </div>
}
