import { useLayoutEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function CtaSection({ url }) {
  const sectionRef = useRef(null)
  const bannerRef = useRef(null)
  const headingRef = useRef(null)
  const btnWrapRef = useRef(null)
  const orbOneRef = useRef(null)
  const orbTwoRef = useRef(null)
  const ringOneRef = useRef(null)
  const ringTwoRef = useRef(null)
  const spotlightRef = useRef(null)

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          wide: '(min-width: 641px)',
        },
        ({ conditions: { motion, wide } }) => {
          if (!motion) return

          const split = SplitText.create(headingRef.current, {
            type: 'lines',
            mask: 'lines',
          })

          const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: {
              trigger: bannerRef.current,
              start: 'top 85%',
              once: true,
            },
            onComplete: () => split.revert(),
          })

          tl.fromTo(
            bannerRef.current,
            { y: 26, scale: 0.96, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.75,
              clearProps: 'transform,opacity,visibility',
            },
            0
          )
            .from(
              split.lines,
              { yPercent: 105, duration: 0.75, stagger: 0.1 },
              0.18
            )
            .from(
              btnWrapRef.current,
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.6,
                clearProps: 'transform,opacity,visibility',
              },
              0.38
            )

          // Smooth, noticeable gentle floating for background orbs, rings & subtle shimmer
          if (wide) {
            gsap.to(orbOneRef.current, {
              x: 56,
              y: 28,
              scale: 1.12,
              duration: 5.2,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            })
            gsap.to(orbTwoRef.current, {
              x: -58,
              y: -28,
              scale: 1.12,
              duration: 6.0,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            })
            gsap.to(ringOneRef.current, {
              x: -30,
              y: 20,
              rotation: 12,
              duration: 7.2,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            })
            gsap.to(ringTwoRef.current, {
              x: 32,
              y: -20,
              rotation: -12,
              duration: 8.0,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            })
          }
        }
      )
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  const onPointerMove = e => {
    if (e.pointerType !== 'mouse' || !bannerRef.current || !spotlightRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = bannerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    gsap.to(spotlightRef.current, {
      x: x - 180,
      y: y - 180,
      opacity: 1,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const onPointerLeave = () => {
    if (!spotlightRef.current) return
    gsap.to(spotlightRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  return (
    <section
      className="cta-section"
      ref={sectionRef}
      aria-labelledby="cta-heading"
    >
      <div className="wrap">
        <div
          className="cta-banner"
          ref={bannerRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <span className="cta-shimmer" aria-hidden="true" />
          <span className="cta-spotlight" ref={spotlightRef} aria-hidden="true" />
          <span className="cta-orb cta-orb-1" ref={orbOneRef} aria-hidden="true" />
          <span className="cta-orb cta-orb-2" ref={orbTwoRef} aria-hidden="true" />
          <span className="cta-ring cta-ring-1" ref={ringOneRef} aria-hidden="true" />
          <span className="cta-ring cta-ring-2" ref={ringTwoRef} aria-hidden="true" />

          <div className="cta-content">
            <h2 id="cta-heading" className="cta-heading" ref={headingRef}>
              Our experts can guide you on what&apos;s best for Your Business&apos;
              Growth!
            </h2>
            <div className="cta-btn-wrap" ref={btnWrapRef}>
              <a className="cta-btn" href={url('/contact-us/')}>
                Get in Touch
                <ArrowRight
                  className="cta-btn-arrow"
                  size={17}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
