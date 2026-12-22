import { useLayoutEffect, useRef } from 'react'
import { CircleArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function FeaturedServices({ url }) {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const gridRef = useRef(null)
  const ctaRef = useRef(null)

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create(headingRef.current, {
          type: 'lines',
          mask: 'lines',
        })

        const headerTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 82%',
            once: true,
          },
          onComplete: () => split.revert(),
        })

        headerTl
          .from(
            kickerRef.current,
            { y: 16, autoAlpha: 0, duration: 0.55, clearProps: 'transform,opacity,visibility' },
            0
          )
          .from(
            split.lines,
            { yPercent: 105, duration: 0.75, stagger: 0.09 },
            0.1
          )
          .from(
            descRef.current,
            { y: 16, autoAlpha: 0, duration: 0.6, clearProps: 'transform,opacity,visibility' },
            0.25
          )

        const cards = Array.from(gridRef.current.children)
        gsap.from(cards, {
          y: 28,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 84%',
            once: true,
          },
        })

        gsap.from(ctaRef.current, {
          y: 18,
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 92%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section
      className="services-section"
      ref={sectionRef}
      aria-labelledby="featured-services-heading"
    >
      <div className="wrap">
        <div className="services-header" ref={headerRef}>
          <p className="services-kicker" ref={kickerRef}>
            Featured Services
          </p>
          <h2
            id="featured-services-heading"
            className="services-heading"
            ref={headingRef}
          >
            Build Audience and{' '}
            <span className="services-accent">Grow Your Business</span>
          </h2>
          <p className="services-sub" ref={descRef}>
            Offering tailored solutions to meet your unique needs with our
            featured services.
          </p>
        </div>

        <div className="services-grid" ref={gridRef}>
          {d.services.map(([icon, title, text, cta, href]) => (
            <div className="services-card-slot" key={title}>
              <a className="services-card" href={url(href)}>
                <div className="services-icon-wrap" aria-hidden="true">
                  <img
                    src={d.imgUrl(`${icon}-color-min.webp`)}
                    alt=""
                    width="64"
                    height="64"
                    loading="lazy"
                    className="services-icon"
                  />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="services-link">
                  {cta}
                  <CircleArrowRight
                    className="services-arrow"
                    size={17}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          ))}
        </div>

        <div className="services-actions" ref={ctaRef}>
          <a className="services-btn" href={url('/services/')}>
            View All Services
          </a>
        </div>
      </div>
    </section>
  )
}
