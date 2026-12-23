import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'
import clientLogos from './clientLogos'

// Equalise visual weight: same area for every logo, clamped to the slot
const logoStyle = file => {
  const e = clientLogos[file]
  if (!e) return undefined
  const ar = e[1]
  const w = Math.min(100, Math.sqrt(0.6 * ar) * 100 / Math.sqrt(2.6))
  return { width: `${w.toFixed(1)}%`, maxHeight: `${Math.min(100, (w * 2.6 / ar)).toFixed(1)}%` }
}
const logoSrc = file => (clientLogos[file] ? clientLogos[file][0] : d.imgUrl(file))

gsap.registerPlugin(ScrollTrigger, SplitText)

function StatIcon({ index }) {
  const common = {
    width: 52,
    height: 52,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  // 0: Project Completed (lightbulb + gears), 1: IT Specialist (headset agent),
  // 2: Happy Clients (hands holding heart), 3: Smart Solution (lightbulb + puzzle)
  if (index === 0) {
    return (
      <svg {...common}>
        <path d="M18 33h12M19.5 37.5h9M21.5 41.5h5" />
        <path d="M15.5 28c-2.6-2.2-4.2-5.4-4.2-9 0-6.5 5.3-11.8 11.8-11.8 2.2 0 4.3.6 6.1 1.7" />
        <path d="M29.8 28c1.5-1.3 2.7-3 3.4-4.9" />
        <path d="M18 28v5h12v-5" />
        <circle cx="33.5" cy="14.5" r="4.2" />
        <path d="M33.5 8.5v1.6M33.5 18.9v1.6M27.5 14.5h1.6M37.9 14.5h1.6M29.3 10.3l1.1 1.1M36.6 17.6l1.1 1.1M37.7 10.3l-1.1 1.1M30.4 17.6l-1.1 1.1" />
        <path d="M21.5 22v-5l-2.5-2M26.5 22v-5l2.5-2" />
      </svg>
    )
  }

  if (index === 1) {
    return (
      <svg {...common}>
        <circle cx="24" cy="17.5" r="6.2" />
        <path d="M15.5 18v-1.2a8.5 8.5 0 0 1 17 0V18" />
        <rect x="13" y="16.5" width="3" height="5.5" rx="1.5" />
        <rect x="32" y="16.5" width="3" height="5.5" rx="1.5" />
        <path d="M33.5 22c0 3-2.2 4.5-6 4.5H25" />
        <path d="M12.5 40.5c0-6.2 5.1-10.5 11.5-10.5s11.5 4.3 11.5 10.5" />
        <path d="M24 30v10.5M21.5 34l2.5-4 2.5 4" />
      </svg>
    )
  }

  if (index === 2) {
    return (
      <svg {...common}>
        <path d="M24 25.5c-5.2-3.4-8.5-6.6-8.5-10.5a5 5 0 0 1 8.5-3.4A5 5 0 0 1 32.5 15c0 3.9-3.3 7.1-8.5 10.5z" />
        <path d="M24 15.8v4.4M21.8 18h4.4" />
        <path d="M9.5 24.5v11.2c0 1.4.8 2.7 2 3.4l5.8 3.2c1.2.7 2.7.2 3.3-1l1.2-2.4c.5-1 .2-2.2-.7-2.9l-4.6-3.6v-7.9c0-1.1-.9-2-2-2s-2 .9-2 2v5" />
        <path d="M38.5 24.5v11.2c0 1.4-.8 2.7-2 3.4l-5.8 3.2c-1.2.7-2.7.2-3.3-1l-1.2-2.4c-.5-1-.2-2.2.7-2.9l4.6-3.6v-7.9c0-1.1.9-2 2-2s2 .9 2 2v5" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M18.5 33.5h11M20 37.8h8M22 41.8h4" />
      <path d="M18.5 33.5v-4.8c-3.5-2.1-5.8-5.9-5.8-10.2 0-6.4 5.1-11.5 11.3-11.5 2.5 0 4.8.8 6.7 2.2" />
      <path d="M29.5 33.5v-4.8c2.9-1.7 5-4.7 5.6-8.2" />
      <path d="M24 7v26.5" />
      <path d="M24 15.5h3.5a2 2 0 1 1 0 4H24" />
      <path d="M29.5 8.5h4.2v3a2 2 0 1 0 0 4v3h4.3v-4.3a2 2 0 1 1 0-4V8.5h-8.5z" />
    </svg>
  )
}

export default function ClientsAndStats() {
  const wrapperRef = useRef(null)
  const headerRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const trackRef = useRef(null)
  const marqueeTweenRef = useRef(null)
  const statsRef = useRef(null)
  const statItemRefs = useRef([])
  const statIconRefs = useRef([])
  const statCountRefs = useRef([])

  useLayoutEffect(() => {
    const rootEl = wrapperRef.current
    if (!rootEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Section 1: Heading fade-up reveal
        const split = SplitText.create(headingRef.current, {
          type: 'lines',
          mask: 'lines',
        })

        const headTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 84%',
            once: true,
          },
          onComplete: () => split.revert(),
        })

        headTl
          .from(
            kickerRef.current,
            { y: 14, autoAlpha: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' },
            0
          )
          .from(
            split.lines,
            { yPercent: 105, duration: 0.75, stagger: 0.09 },
            0.08
          )
          .from(
            descRef.current,
            { y: 14, autoAlpha: 0, duration: 0.55, clearProps: 'transform,opacity,visibility' },
            0.22
          )

        // Seamless GSAP horizontal marquee
        marqueeTweenRef.current = gsap.fromTo(
          trackRef.current,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration: 54,
            ease: 'none',
            repeat: -1,
          }
        )

        // Section 2: Staggered statistics entrance + count-up
        const items = statItemRefs.current.filter(Boolean)
        const icons = statIconRefs.current.filter(Boolean)
        const counts = statCountRefs.current.filter(Boolean)

        const statsTl = gsap.timeline({
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            once: true,
          },
        })

        statsTl
          .from(
            items,
            {
              y: 24,
              autoAlpha: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            0
          )
          .from(
            icons,
            {
              y: 12,
              scale: 0.88,
              autoAlpha: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity,visibility',
            },
            0.05
          )

        counts.forEach((el, idx) => {
          const target = Number(el.dataset.to)
          statsTl.fromTo(
            el,
            { textContent: 0 },
            {
              textContent: target,
              duration: 1.7,
              snap: { textContent: 1 },
              ease: 'power2.out',
            },
            0.12 + idx * 0.08
          )
        })
      })
    }, wrapperRef)

    return () => {
      marqueeTweenRef.current = null
      mm.revert()
      ctx.revert()
    }
  }, [])

  const slowMarquee = () => {
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, { timeScale: 0.15, duration: 0.4, ease: 'power2.out' })
    }
  }

  const resumeMarquee = () => {
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, { timeScale: 1, duration: 0.4, ease: 'power2.out' })
    }
  }

  return (
    <div ref={wrapperRef}>
      <section className="clients-section" aria-labelledby="clients-heading">
        <div className="wrap">
          <div className="clients-header" ref={headerRef}>
            <p className="clients-kicker" ref={kickerRef}>
              We work with
            </p>
            <h2 id="clients-heading" className="clients-heading" ref={headingRef}>
              550+ Ecommerce Company Growing with Our Technical Solutions
            </h2>
            <p className="clients-sub" ref={descRef}>
              We work with businesses to streamline processes and enhance
              efficiency through tailored solutions.
            </p>
          </div>
        </div>

        <div
          className="clients-marquee"
          onMouseEnter={slowMarquee}
          onMouseLeave={resumeMarquee}
        >
          <div className="clients-track" ref={trackRef}>
            <div className="clients-group">
              {d.clients.map((file, i) => (
                <div className="clients-logo-slot" key={`a-${file}-${i}`}>
                  <img
                    src={logoSrc(file)}
                    style={logoStyle(file)}
                    alt="Client logo"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
            <div className="clients-group clients-group-dup" aria-hidden="true">
              {d.clients.map((file, i) => (
                <div className="clients-logo-slot" key={`b-${file}-${i}`}>
                  <img
                    src={logoSrc(file)}
                    style={logoStyle(file)}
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

      <section className="stats-section" ref={statsRef} aria-label="Company statistics">
        <div className="wrap stats-grid">
          {d.stats.map(([num, suffix, label], idx) => (
            <div
              className="stat-item"
              key={label}
              ref={el => {
                statItemRefs.current[idx] = el
              }}
            >
              <div
                className="stat-icon"
                ref={el => {
                  statIconRefs.current[idx] = el
                }}
              >
                <StatIcon index={idx} />
              </div>
              <strong className="stat-value">
                <span
                  data-to={num}
                  ref={el => {
                    statCountRefs.current[idx] = el
                  }}
                >
                  {num}
                </span>
                {suffix}
              </strong>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
