import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function TechnologiesSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const tabsRef = useRef(null)
  const marqueeRef = useRef(null)
  const trackRef = useRef(null)
  const groupRef = useRef(null)
  const marqueeTweenRef = useRef(null)

  const categories = Object.keys(d.tech)
  const [tab, setTab] = useState(categories[0])

  const baseItems = d.tech[tab]
  const repeatCount = baseItems.length <= 4 ? 3 : 2
  const halfItems = Array.from({ length: repeatCount }, (_, cycle) =>
    baseItems.map((item, idx) => ({ item, cycle, idx }))
  ).flat()

  // One-time entrance animation for heading & tabs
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

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 84%',
            once: true,
          },
          onComplete: () => split.revert(),
        })

        tl.from(
          kickerRef.current,
          { y: 12, autoAlpha: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' },
          0
        )
          .from(split.lines, { yPercent: 105, duration: 0.75, stagger: 0.09 }, 0.08)
          .from(
            subRef.current,
            { y: 12, autoAlpha: 0, duration: 0.55, clearProps: 'transform,opacity,visibility' },
            0.2
          )
          .from(
            tabsRef.current,
            { y: 12, autoAlpha: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' },
            0.3
          )
      })
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  // Continuous seamless GSAP marquee (rebuilds cleanly when category changes)
  useLayoutEffect(() => {
    const trackEl = trackRef.current
    const groupEl = groupRef.current
    if (!trackEl || !groupEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          marqueeRef.current,
          { autoAlpha: 0.35, y: 6 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'opacity,visibility,transform' }
        )

        const halfWidth = groupEl.getBoundingClientRect().width || 2200
        const duration = Math.max(18, halfWidth / 58)

        marqueeTweenRef.current = gsap.fromTo(
          trackEl,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration,
            ease: 'none',
            repeat: -1,
          }
        )
      })
    }, marqueeRef)

    return () => {
      marqueeTweenRef.current = null
      mm.revert()
      ctx.revert()
    }
  }, [tab])

  const pauseMarquee = () => {
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, { timeScale: 0, duration: 0.35, ease: 'power2.out' })
    }
  }

  const resumeMarquee = () => {
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, { timeScale: 1, duration: 0.35, ease: 'power2.out' })
    }
  }

  return (
    <section
      className="tech-section"
      ref={sectionRef}
      aria-labelledby="technologies-heading"
    >
      <div className="wrap">
        <div className="tech-header" ref={headerRef}>
          <p className="tech-kicker" ref={kickerRef}>
            Technologies
          </p>
          <h2 id="technologies-heading" className="tech-heading" ref={headingRef}>
            Technologies we use
          </h2>
          <p className="tech-sub" ref={subRef}>
            Building secure, scalable and high-performance digital solutions.
          </p>

          <div
            className="tech-tabs"
            ref={tabsRef}
            role="tablist"
            aria-label="Technology categories"
          >
            {categories.map(category => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={tab === category}
                className={`tech-tab${tab === category ? ' is-active' : ''}`}
                onClick={() => setTab(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="tech-marquee"
        ref={marqueeRef}
        onMouseEnter={pauseMarquee}
        onMouseLeave={resumeMarquee}
        onTouchStart={pauseMarquee}
        onTouchEnd={resumeMarquee}
        onTouchCancel={resumeMarquee}
      >
        <div className="tech-track" ref={trackRef}>
          <div className="tech-group" ref={groupRef}>
            {halfItems.map(({ item: [name, file], cycle, idx }) => (
              <div
                className={`tech-card${cycle > 0 ? ' tech-card-repeat' : ''}`}
                key={`a-${tab}-${cycle}-${name}-${idx}`}
                aria-hidden={cycle > 0 ? 'true' : undefined}
              >
                <img
                  src={`${d.up}${file}`}
                  alt={cycle === 0 ? name : ''}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          <div className="tech-group tech-group-dup" aria-hidden="true">
            {halfItems.map(({ item: [name, file], cycle, idx }) => (
              <div
                className="tech-card"
                key={`b-${tab}-${cycle}-${name}-${idx}`}
              >
                <img
                  src={`${d.up}${file}`}
                  alt=""
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
