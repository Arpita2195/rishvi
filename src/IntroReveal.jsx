import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BIG_WORD = 'RISHVI'.split('')

export default function IntroReveal() {
  const sectionRef = useRef(null)
  const curtainRef = useRef(null)
  const ambientBlueRef = useRef(null)
  const ambientVioletRef = useRef(null)
  const haloRef = useRef(null)
  const logoGroupRef = useRef(null)
  const iconWrapRef = useRef(null)
  const iconQRefs = useRef([])
  const letterSliceRefs = useRef([])
  const taglineRef = useRef(null)
  const bigTypeTrackRef = useRef(null)
  const bigLetterRefs = useRef([])

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    const curtainEl = curtainRef.current
    if (!sectionEl || !curtainEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 769px)',
        },
        ({ conditions: { motion, desktop } }) => {
          if (!motion) return

          // Ambient lighting subtle atmospheric drift
          gsap.to(ambientBlueRef.current, {
            xPercent: 7,
            yPercent: 5,
            scale: 1.07,
            duration: 7.0,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          })

          gsap.to(ambientVioletRef.current, {
            xPercent: -7,
            yPercent: -5,
            scale: 1.07,
            duration: 8.2,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          })

          // Initial cinematic progressive reveal of the ORIGINAL colored RISHVI logo
          // followed by dynamic Telha Clarke-inspired oversized typography sweep
          const introTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
          })

          const quadrants = iconQRefs.current.filter(Boolean)
          const letterSlices = letterSliceRefs.current.filter(Boolean)
          const bigLetters = bigLetterRefs.current.filter(Boolean)

          const qOffsets = [
            { x: -24, y: -18, rotation: -10 },
            { x: 24, y: -18, rotation: 10 },
            { x: -24, y: 18, rotation: 10 },
            { x: 24, y: 18, rotation: -10 },
          ]

          introTl
            // 1. Soft radial illumination builds behind the center stage
            .fromTo(
              haloRef.current,
              { autoAlpha: 0, scale: 0.72 },
              { autoAlpha: 1, scale: 1, duration: 1.1, ease: 'power2.out' },
              0
            )
            // 2. Blue-purple geometric icon unveils cleanly quadrant by quadrant
            .fromTo(
              quadrants,
              {
                x: i => qOffsets[i]?.x ?? 0,
                y: i => qOffsets[i]?.y ?? 0,
                rotation: i => qOffsets[i]?.rotation ?? 0,
                scale: 0.68,
                autoAlpha: 0,
              },
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.95,
                stagger: 0.085,
                ease: 'expo.out',
              },
              0.12
            )
            .fromTo(
              iconWrapRef.current,
              { scale: 1.08 },
              { scale: 1, duration: 1.0, ease: 'power3.out' },
              0.25
            )
            // 3. Original colored RISHVI wordmark letters unveil sequentially via mask + rise
            .fromTo(
              letterSlices,
              {
                y: 26,
                scale: 0.94,
                autoAlpha: 0,
              },
              {
                y: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.78,
                stagger: 0.065,
                ease: 'expo.out',
              },
              0.88
            )
            // 4. Original HYPER COMMERCE tagline wipes smoothly into view as final detail
            .fromTo(
              taglineRef.current,
              {
                clipPath: 'inset(64.7% 100% 0% 32.7%)',
                y: 10,
                autoAlpha: 0,
              },
              {
                clipPath: 'inset(64.7% 0% 0% 32.7%)',
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
                ease: 'power3.out',
              },
              1.42
            )
            // 5. Dynamic oversized RISHVI typography (Telha Clarke-inspired) enters & sweeps horizontally
            .fromTo(
              bigTypeTrackRef.current,
              {
                xPercent: desktop ? 32 : 20,
                autoAlpha: 0,
              },
              {
                xPercent: desktop ? -4 : -2,
                autoAlpha: 1,
                duration: 1.55,
                ease: 'power3.out',
              },
              1.85
            )
            .fromTo(
              bigLetters,
              {
                yPercent: 108,
                scaleY: 1.16,
              },
              {
                yPercent: 0,
                scaleY: 1,
                duration: 0.95,
                stagger: 0.055,
                ease: 'expo.out',
              },
              1.92
            )
            // Gentle visual interaction: centered logo lifts subtly as typography glides behind
            .to(
              logoGroupRef.current,
              {
                scale: 1.03,
                duration: 0.8,
                ease: 'power2.out',
              },
              2.0
            )

          // ScrollTrigger: temporarily pins Intro while original Hero underneath glides into view
          const scrollTl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: sectionEl,
              start: () => (window.innerWidth <= 768 ? 'top 64px' : 'top 82px'),
              end: () => `+=${Math.round(sectionEl.offsetHeight * 0.98)}`,
              pin: true,
              pinSpacing: false,
              scrub: 0.5,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: self => {
                const done = self.progress >= 0.97
                curtainEl.style.pointerEvents = self.progress > 0.55 ? 'none' : 'auto'
                sectionEl.style.visibility = done ? 'hidden' : 'visible'
              },
            },
          })

          scrollTl
            // Oversized RISHVI typography sweeps horizontally off-stage left
            .to(
              bigTypeTrackRef.current,
              {
                xPercent: desktop ? -68 : -48,
                autoAlpha: 0,
                duration: 0.45,
              },
              0
            )
            // Centered colored logo lifts softly & fades cleanly
            .to(
              logoGroupRef.current,
              {
                y: -32,
                scale: 1.04,
                autoAlpha: 0,
                duration: 0.36,
              },
              0.08
            )
            // Ambient lighting & midnight navy curtain lift cleanly to unveil exact original Hero below
            .to(
              [ambientBlueRef.current, ambientVioletRef.current, haloRef.current],
              {
                autoAlpha: 0,
                scale: 1.12,
                duration: 0.45,
              },
              0.18
            )
            .fromTo(
              curtainEl,
              { clipPath: 'inset(0% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.68 },
              0.28
            )
        }
      )
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section
      className="intro-section"
      ref={sectionRef}
      aria-label="Rishvi Hyper Commerce brand introduction"
    >
      <div className="intro-curtain" ref={curtainRef}>
        <div className="intro-bg" aria-hidden="true">
          <div className="intro-ambient intro-ambient-blue" ref={ambientBlueRef} />
          <div
            className="intro-ambient intro-ambient-violet"
            ref={ambientVioletRef}
          />
          <div className="intro-halo" ref={haloRef} />
        </div>

        {/* Dynamic oversized RISHVI typography (Telha Clarke motion language) */}
        <div className="intro-bigtype-layer" aria-hidden="true">
          <div className="intro-bigtype-track" ref={bigTypeTrackRef}>
            <div className="intro-bigtype-row">
              {BIG_WORD.map((ch, idx) => (
                <span className="intro-bigtype-mask" key={`${ch}-${idx}`}>
                  <span
                    className="intro-bigtype-letter"
                    ref={el => {
                      bigLetterRefs.current[idx] = el
                    }}
                  >
                    {ch}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Original colored RISHVI Hyper Commerce logo unveiled progressively */}
        <div className="intro-center">
          <div className="intro-logo-lockup" ref={logoGroupRef}>
            <div className="intro-icon-wrap" ref={iconWrapRef}>
              {[0, 1, 2, 3].map(idx => (
                <img
                  key={idx}
                  src="/uploads/rishvi-logo-white.png"
                  alt=""
                  className={`intro-logo-img intro-icon-q intro-icon-q-${idx + 1}`}
                  ref={el => {
                    iconQRefs.current[idx] = el
                  }}
                  draggable="false"
                />
              ))}
            </div>

            {[0, 1, 2, 3, 4, 5].map(idx => (
              <img
                key={idx}
                src="/uploads/rishvi-logo-white.png"
                alt={idx === 0 ? 'RISHVI' : ''}
                className={`intro-logo-img intro-word-letter intro-word-letter-${idx + 1}`}
                ref={el => {
                  letterSliceRefs.current[idx] = el
                }}
                draggable="false"
              />
            ))}

            <img
              src="/uploads/rishvi-logo-white.png"
              alt="HYPER COMMERCE"
              className="intro-logo-img intro-slice-tagline"
              ref={taglineRef}
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
