import { forwardRef, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const Hero = forwardRef(function Hero({ url }, heroRef) {
  const bgIntroRef = useRef(null)
  const bgParallaxRef = useRef(null)
  const overlayRef = useRef(null)
  const copyParallaxRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const hasPlayedIntroRef = useRef(false)

  useLayoutEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 769px)',
        },
        ({ conditions: { motion, desktop } }) => {
          if (!motion) return

          // A. Initial page-load entrance animation (plays once on mount)
          if (!hasPlayedIntroRef.current) {
            hasPlayedIntroRef.current = true
            const split = SplitText.create(headingRef.current, {
              type: 'lines',
              mask: 'lines',
            })

            const introTl = gsap.timeline({
              defaults: { ease: 'power3.out' },
              onComplete: () => split.revert(),
            })

            introTl
              .fromTo(
                bgIntroRef.current,
                { autoAlpha: 0, scale: 1.05 },
                { autoAlpha: 1, scale: 1, duration: 1.25, ease: 'power2.out' },
                0
              )
              .fromTo(
                kickerRef.current,
                { y: 18, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.7 },
                0.15
              )
              .from(
                split.lines,
                { yPercent: 108, duration: 0.9, stagger: 0.1, ease: 'power4.out' },
                0.24
              )
              .fromTo(
                descRef.current,
                { y: 18, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.75 },
                0.56
              )
              .fromTo(
                ctaRef.current,
                { y: 20, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.7 },
                0.7
              )
          }

          // B, C, D. Scroll-driven layered parallax & hero transition
          if (desktop) {
            const scrollTl = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: '+=45%',
                scrub: 0.6,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })

            scrollTl
              .fromTo(
                bgParallaxRef.current,
                { yPercent: -2, scale: 1.02 },
                { yPercent: 5, scale: 1.15 },
                0
              )
              .fromTo(
                overlayRef.current,
                { opacity: 0.92 },
                { opacity: 1 },
                0
              )
              .fromTo(
                copyParallaxRef.current,
                { y: 0, autoAlpha: 1 },
                { y: -54, autoAlpha: 0.14 },
                0
              )
          } else {
            // Mobile: lighter GPU-friendly scrub without pinning
            gsap.fromTo(
              bgParallaxRef.current,
              { yPercent: -1, scale: 1.02 },
              {
                yPercent: 3,
                scale: 1.07,
                ease: 'none',
                scrollTrigger: {
                  trigger: heroEl,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            )
            gsap.fromTo(
              copyParallaxRef.current,
              { y: 0, autoAlpha: 1 },
              {
                y: -20,
                autoAlpha: 0.75,
                ease: 'none',
                scrollTrigger: {
                  trigger: heroEl,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            )
          }
        }
      )
    }, heroRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [heroRef])

  return (
    <section className="hero" ref={heroRef} aria-label="Introduction">
      <div className="hero-media" ref={bgIntroRef} aria-hidden="true">
        <div className="hero-bg-parallax" ref={bgParallaxRef}>
          <picture>
            <source srcSet="/hero-team.webp" type="image/webp" />
            <img
              src="/hero-team.jpg"
              alt="Rishvi team collaborating around a laptop in a modern office"
              width="1672"
              height="941"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="hero-bg-img"
            />
          </picture>
        </div>
      </div>

      <div className="hero-overlay" ref={overlayRef} aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-copy" ref={copyParallaxRef}>
          <p className="kicker hero-kicker" ref={kickerRef}>
            Linnworks Certified Partners
          </p>
          <h1 className="hero-title" ref={headingRef}>
            Unlocking Potential with Advanced{' '}
            <span className="hero-accent">Linnworks &amp; IT Expertise</span>
          </h1>
          <p className="hero-desc" ref={descRef}>
            Your Trusted Partner for Linnworks Custom Script Service Provider
          </p>
          <div className="hero-cta" ref={ctaRef}>
            <a className="btn" href={url('/contact-us/')}>
              Request For Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
})

export default Hero
