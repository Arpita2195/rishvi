import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import {
  ArrowRight, ArrowUpRight, Workflow, Boxes, Megaphone, CodeXml, Lightbulb, Globe
} from 'lucide-react'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

// one icon per service, in the same order as data.services
const icons = [Workflow, Boxes, Megaphone, CodeXml, Lightbulb, Globe]

export default function FeaturedServices({ url }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(root)

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Heading block: same masked line reveal as the other sections
        const split = SplitText.create(q('.fs-h')[0], { type: 'lines', mask: 'lines' })
        const headTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '.fs-head', start: 'top 88%', once: true },
          onComplete: () => split.revert()
        })
        headTl
          .from(q('.fs-kicker'), { y: 16, autoAlpha: 0, duration: .55, clearProps: 'all' }, 0)
          .from(split.lines, { yPercent: 105, duration: .85, stagger: .1 }, .08)
          .from(q('.fs-lead'), { y: 18, autoAlpha: 0, duration: .6, clearProps: 'all' }, .3)
          .from(q('.fs-btn'), { y: 18, autoAlpha: 0, duration: .6, clearProps: 'all' }, .42)

        // Soft background glows drift at different speeds
        gsap.utils.toArray(q('.fs-glow')).forEach((el, i) =>
          gsap.to(el, {
            yPercent: i % 2 ? -25 : 25, ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true }
          }))

        // Desktop: the arc draws itself while the cards rise into place, centre first
        mm.add('(min-width: 1101px)', () => {
          const cards = q('.fs-card')
          gsap.set(q('.fs-arc-line'), { strokeDasharray: 1, strokeDashoffset: 1 })
          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: '.fs-stage', start: 'top 85%', end: 'top 25%', scrub: .8
            }
          })
          tl.to(q('.fs-arc-line'), { strokeDashoffset: 0, duration: 1 }, 0)
            .from(cards, {
              y: 160, autoAlpha: 0, scale: .88, rotate: (i) => (i < 3 ? -4 : 4),
              duration: .6, stagger: { each: .12, from: 'center' }, ease: 'power3.out'
            }, .1)

          // Subtle parallax: inner cards float a touch slower than outer ones
          cards.forEach((card, i) => {
            const depth = [-26, -14, 0, 0, -14, -26][i] ?? 0
            gsap.fromTo(card.querySelector('.fs-card-in'), { y: 0 }, {
              y: depth * -1, ease: 'none',
              scrollTrigger: { trigger: '.fs-stage', start: 'top bottom', end: 'bottom top', scrub: true }
            })
          })
        })

        // Tablet / mobile: simple staggered reveal per card
        mm.add('(max-width: 1100px)', () => {
          gsap.utils.toArray(q('.fs-card')).forEach((card) =>
            gsap.from(card, {
              y: 50, autoAlpha: 0, duration: .7, ease: 'power3.out', clearProps: 'all',
              scrollTrigger: { trigger: card, start: 'top 90%', once: true }
            }))
        })
      })
    }, root)

    // Fonts / images can shift the layout after mount: recalculate trigger positions
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [])

  return (
    <section className="fs" ref={root} aria-labelledby="featured-services-heading">
      <div className="fs-panel">
        <span className="fs-glow fs-glow-a" aria-hidden="true" />
        <span className="fs-glow fs-glow-b" aria-hidden="true" />

        <div className="fs-head">
          <p className="fs-kicker">Featured Services</p>
          <h2 id="featured-services-heading" className="fs-h">
            Build Audience and Grow Your Business
          </h2>
          <p className="fs-lead">
            Offering tailored solutions to meet your unique needs with our
            featured services.
          </p>
          <a className="fs-btn" href={url('/services/')}>
            <span>View All Services</span>
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <div className="fs-stage">
          <svg className="fs-arc" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
            <path className="fs-arc-line" pathLength="1" d="M0 12 Q500 250 1000 12" />
          </svg>

          <ul className="fs-cards">
            {d.services.map(([, title, desc, cta, href], i) => {
              const Icon = icons[i] || Globe
              return (
                <li key={title} className="fs-card">
                  <div className="fs-card-in">
                    <span className="fs-icon" aria-hidden="true">
                      <Icon size={30} strokeWidth={1.5} />
                    </span>
                    <h3 className="fs-name">{title}</h3>
                    <p className="fs-desc">{desc}</p>
                    <a className="fs-cta" href={url(href)} aria-label={cta}>
                      <span>Explore</span>
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
