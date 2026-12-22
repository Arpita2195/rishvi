import { useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

const CARD_THEMES = [
  { bg: '#B88AE8', tag: '01' },
  { bg: '#D99BCB', tag: '02' },
  { bg: '#91A5EE', tag: '03' },
]

export default function FaqSection() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const imageWrapRef = useRef(null)
  const imageFloatRef = useRef(null)
  const orbOneRef = useRef(null)
  const orbTwoRef = useRef(null)
  const slotRefs = useRef([])
  const cardRefs = useRef([])

  const [openMap, setOpenMap] = useState(() => d.faqs.map(() => true))

  const toggleCard = idx => {
    setOpenMap(prev => prev.map((v, i) => (i === idx ? !v : v)))
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          stackable: '(min-width: 641px)',
        },
        ({ conditions: { motion, stackable } }) => {
          if (!motion) return

          // Left intro & photo entrance
          const split = SplitText.create(headingRef.current, {
            type: 'lines',
            mask: 'lines',
          })

          const introTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: {
              trigger: introRef.current,
              start: 'top 84%',
              once: true,
            },
            onComplete: () => split.revert(),
          })

          introTl
            .from(
              kickerRef.current,
              {
                y: 14,
                autoAlpha: 0,
                duration: 0.55,
                clearProps: 'transform,opacity,visibility',
              },
              0
            )
            .from(
              split.lines,
              { yPercent: 105, duration: 0.75, stagger: 0.09 },
              0.1
            )
            .from(
              imageWrapRef.current,
              {
                y: 24,
                scale: 0.94,
                autoAlpha: 0,
                duration: 0.85,
                clearProps: 'transform,opacity,visibility',
              },
              0.2
            )

          // Subtle continuous GSAP floating animation on the 3D visual & ambient orbs
          gsap.fromTo(
            imageFloatRef.current,
            { y: 6, rotation: -0.6 },
            {
              y: -10,
              rotation: 0.8,
              duration: 3.6,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            }
          )

          gsap.to(orbOneRef.current, {
            y: -14,
            x: 8,
            duration: 4.4,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          })

          gsap.to(orbTwoRef.current, {
            y: 12,
            x: -8,
            duration: 5.1,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          })

          const slots = slotRefs.current.filter(Boolean)
          const cards = cardRefs.current.filter(Boolean)

          if (stackable) {
            // Each card gently rises into place as it enters viewport
            cards.forEach((card, i) => {
              gsap.from(card, {
                y: 36,
                autoAlpha: 0,
                duration: 0.7,
                ease: 'power3.out',
                clearProps: 'opacity,visibility',
                scrollTrigger: {
                  trigger: slots[i],
                  start: 'top 88%',
                  once: true,
                },
              })
            })

            // Reference-style stacked depth: as each later card slides over earlier cards,
            // previous cards subtly scale back while keeping their top edge peeking out
            cards.forEach((card, i) => {
              const laterCount = cards.length - 1 - i
              if (laterCount <= 0) return

              const targetScale = 1 - laterCount * 0.045
              const nextSlot = slots[i + 1]
              const lastSlot = slots[slots.length - 1]

              gsap.fromTo(
                card,
                { scale: 1 },
                {
                  scale: targetScale,
                  ease: 'none',
                  transformOrigin: 'top center',
                  scrollTrigger: {
                    trigger: nextSlot,
                    start: 'top 85%',
                    endTrigger: lastSlot,
                    end: 'top 160px',
                    scrub: 0.45,
                    invalidateOnRefresh: true,
                  },
                }
              )
            })
          } else {
            // Mobile: simple clean fade-up per card without sticky stacking
            cards.forEach((card, i) => {
              gsap.from(card, {
                y: 24,
                autoAlpha: 0,
                duration: 0.6,
                ease: 'power3.out',
                clearProps: 'transform,opacity,visibility',
                scrollTrigger: {
                  trigger: slots[i],
                  start: 'top 90%',
                  once: true,
                },
              })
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

  const faqBlobPath =
    'M 0.28,0.09 C 0.44,0.01 0.62,0.01 0.78,0.06 C 0.91,0.10 0.96,0.25 0.95,0.42 C 0.94,0.59 0.97,0.76 0.86,0.87 C 0.75,0.98 0.61,0.93 0.48,0.90 C 0.34,0.87 0.24,0.92 0.12,0.84 C 0.01,0.76 0.02,0.58 0.10,0.44 C 0.17,0.31 0.14,0.16 0.28,0.09 Z'

  return (
    <section
      className="faq-section"
      ref={sectionRef}
      aria-labelledby="faq-heading"
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="faq-clip-defs"
        focusable="false"
      >
        <defs>
          <clipPath id="faq-organic-clip" clipPathUnits="objectBoundingBox">
            <path d={faqBlobPath} />
          </clipPath>
        </defs>
      </svg>

      <div className="wrap faq-layout">
        <div className="faq-intro" ref={introRef}>
          <p className="faq-kicker" ref={kickerRef}>
            Help of the following FAQ’s
          </p>
          <h2 id="faq-heading" className="faq-heading" ref={headingRef}>
            Who Love To Work Together
          </h2>
          <div className="faq-visual-stage" ref={imageWrapRef}>
            <div className="faq-visual-glow" aria-hidden="true" />
            <div className="faq-visual-echo" aria-hidden="true" />
            <span className="faq-float-orb faq-float-orb-1" ref={orbOneRef} aria-hidden="true" />
            <span className="faq-float-orb faq-float-orb-2" ref={orbTwoRef} aria-hidden="true" />
            <div className="faq-visual-float" ref={imageFloatRef}>
              <div className="faq-visual-shadow">
                <div className="faq-visual-mask">
                  <picture>
                    <source srcSet="/faq-3d-visual.webp" type="image/webp" />
                    <img
                      src="/faq-3d-visual.jpg"
                      alt="3D illustration of floating question marks, chat bubbles, and customer support headset"
                      width="1152"
                      height="864"
                      loading="lazy"
                      className="faq-visual-img"
                    />
                  </picture>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="faq-stack">
          {d.faqs.map(([question, answer], idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length]
            const isOpen = openMap[idx]
            const answerId = `faq-answer-${idx}`

            return (
              <div
                className="faq-card-slot"
                key={question}
                style={{ '--faq-i': idx }}
                ref={el => {
                  slotRefs.current[idx] = el
                }}
              >
                <article
                  className={`faq-card${isOpen ? ' is-open' : ''}`}
                  style={{ '--card-bg': theme.bg }}
                  ref={el => {
                    cardRefs.current[idx] = el
                  }}
                >
                  <div className="faq-card-top">
                    <span className="faq-badge" aria-hidden="true">
                      FAQ {theme.tag}
                    </span>
                    <button
                      type="button"
                      className="faq-toggle"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      aria-label={isOpen ? 'Collapse answer' : 'Expand answer'}
                      onClick={() => toggleCard(idx)}
                    >
                      <ChevronDown
                        className="faq-toggle-icon"
                        size={20}
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <h3 className="faq-question">
                    <button
                      type="button"
                      className="faq-question-btn"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleCard(idx)}
                    >
                      {question}
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    className="faq-answer-wrap"
                    hidden={!isOpen}
                  >
                    <p className="faq-answer">{answer}</p>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
