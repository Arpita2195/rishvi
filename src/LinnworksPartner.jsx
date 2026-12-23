import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function LinnworksPartner({ url }) {
  const sectionRef = useRef(null)
  const tiltRef = useRef(null)
  const copyRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const frameRevealRef = useRef(null)
  const frameFloatRef = useRef(null)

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

        const copyTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: copyRef.current,
            start: 'top 84%',
            once: true,
          },
          onComplete: () => split.revert(),
        })

        copyTl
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
            descRef.current,
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.6,
              clearProps: 'transform,opacity,visibility',
            },
            0.24
          )
          .from(
            ctaRef.current,
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.55,
              clearProps: 'transform,opacity,visibility',
            },
            0.34
          )

        gsap.from(frameRevealRef.current, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: frameRevealRef.current,
            start: 'top 85%',
            once: true,
          },
        })

        // Subtle continuous floating motion on the certificate frame
        gsap.fromTo(
          frameFloatRef.current,
          { y: 4 },
          {
            y: -6,
            duration: 3.8,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          }
        )
      })

      // 3D tilt + moving sheen (fine pointers only)
      mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
        const el = tiltRef.current
        if (!el) return
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' })
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' })
        const move = (e) => {
          const r = el.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width
          const py = (e.clientY - r.top) / r.height
          ry((px - 0.5) * 8)
          rx((0.5 - py) * 6)
          el.style.setProperty('--sx', `${px * 100}%`)
          el.style.setProperty('--sy', `${py * 100}%`)
          el.classList.add('is-tilt')
        }
        const leave = () => { rx(0); ry(0); el.classList.remove('is-tilt') }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
          gsap.set(el, { clearProps: 'rotationX,rotationY,transform' })
        }
      })
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section
      className="partner-section"
      ref={sectionRef}
      aria-labelledby="partner-heading"
    >
      <div className="wrap partner-grid">
        <div className="partner-copy" ref={copyRef}>
          <p className="partner-kicker" ref={kickerRef}>
            Who we are
          </p>
          <h2 id="partner-heading" className="partner-heading" ref={headingRef}>
            Linnworks Certified Partner
          </h2>
          <p className="partner-desc" ref={descRef}>
            Rishvi Ltd is proud to be recognized as a Linnworks Certified
            Partner, demonstrating our expertise and commitment to excellence in
            providing tailored solutions for Linnworks users.
          </p>
          <div className="partner-actions" ref={ctaRef}>
            <a className="btn" href={url('/linnworks/')}>
              Linnwork App
            </a>
          </div>
        </div>

        <div className="partner-visual" ref={frameRevealRef}>
          <div className="partner-glow" aria-hidden="true" />
          <div className="partner-cert-float" ref={frameFloatRef}>
            <div className="partner-cert-tilt" ref={tiltRef}>
            <div className="partner-cert-frame">
              <div className="partner-cert-mat">
                <img
                  src={d.imgUrl('2024/08/Linnworks-Certified-Partner-Certificate-340x240-1.png.webp')}
                  alt="Certificate"
                  loading="lazy"
                  className="partner-cert-img"
                />
              </div>
            </div>
            <span className="partner-sheen" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
