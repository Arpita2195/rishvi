import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

const CERTIFICATIONS = [
  {
    file: '9138d2_05c1b6701b7b4277a30a1bfc8b2ce527mv2-1.webp',
    alt: 'ISO Certified',
    text: 'We are ISO/IEC 27001:2022 certified, ensuring world-class information security management.',
  },
  {
    file: 'CMMI-3-scaled.webp',
    alt: 'CMMI Level 3',
    text: 'We are a CMMI Level 3 certified organization, committed to continuous process improvement and quality delivery.',
  },
]

export default function CertificationSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const gridRef = useRef(null)
  const slotRefs = useRef([])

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
              { y: 12, autoAlpha: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' },
              0
            )
            .from(split.lines, { yPercent: 105, duration: 0.75, stagger: 0.09 }, 0.08)
            .from(
              subRef.current,
              { y: 12, autoAlpha: 0, duration: 0.55, clearProps: 'transform,opacity,visibility' },
              0.22
            )

          const slots = slotRefs.current.filter(Boolean)

          if (wide) {
            // Emblematica-inspired entrance: Card 1 glides in from the left, Card 2 from the right with subtle tilt
            const enterX = window.innerWidth < 960 ? 220 : 380
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 82%',
                once: true,
              },
            })

            slots.forEach((slot, idx) => {
              const fromLeft = idx === 0
              tl.fromTo(
                slot,
                {
                  x: fromLeft ? -enterX : enterX,
                  y: 28,
                  rotation: fromLeft ? -6 : 6,
                  scale: 0.94,
                  autoAlpha: 0,
                },
                {
                  x: 0,
                  y: 0,
                  rotation: 0,
                  scale: 1,
                  autoAlpha: 1,
                  duration: 0.95,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity,visibility',
                },
                idx * 0.14
              )
            })
          } else {
            // Mobile: clean vertical staggered fade-up without horizontal spread
            gsap.from(slots, {
              y: 24,
              autoAlpha: 0,
              duration: 0.65,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 86%',
                once: true,
              },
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

  return (
    <section
      className="cert-section"
      ref={sectionRef}
      aria-labelledby="certification-heading"
    >
      <div className="wrap">
        <div className="cert-header" ref={headerRef}>
          <p className="cert-kicker" ref={kickerRef}>
            Certification
          </p>
          <h2 id="certification-heading" className="cert-heading" ref={headingRef}>
            Quality Standards &amp; Accreditations
          </h2>
          <p className="cert-sub" ref={subRef}>
            Committed to excellence through certified processes and validated
            performance.
          </p>
        </div>

        <div className="cert-grid" ref={gridRef}>
          {CERTIFICATIONS.map((item, idx) => (
            <div
              className="cert-card-slot"
              key={item.alt}
              ref={el => {
                slotRefs.current[idx] = el
              }}
            >
              <article className="cert-card">
                <div className="cert-glow" aria-hidden="true" />
                <div className="cert-dots" aria-hidden="true" />
                <div className="cert-logo-box">
                  <img
                    src={`${d.up}${item.file}`}
                    alt={item.alt}
                    loading="lazy"
                    className="cert-logo"
                  />
                </div>
                <div className="cert-divider" aria-hidden="true" />
                <p className="cert-desc">{item.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
