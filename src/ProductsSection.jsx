import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

const PRODUCTS = d.products
const TOTAL = PRODUCTS.length
const RING_ITEMS = [...PRODUCTS, ...PRODUCTS].map((item, ringIdx) => ({
  ...item,
  ringIdx,
  baseIdx: ringIdx % TOTAL,
}))
const RING_LEN = RING_ITEMS.length
const HALF_RING = RING_LEN / 2

function wrapRel(value) {
  let r = (((value % RING_LEN) + RING_LEN) % RING_LEN)
  if (r >= HALF_RING) r -= RING_LEN
  return r
}

function ProductVisual({ id }) {
  switch (id) {
    case 'hypership-ai':
      return (
        <svg viewBox="0 0 280 184" fill="none" className="product-mock-svg" aria-hidden="true">
          <rect x="10" y="10" width="260" height="164" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
          <rect x="24" y="24" width="128" height="72" rx="10" fill="rgba(16,24,64,0.42)" stroke="rgba(157,189,245,0.32)" />
          <path d="M56 44l20-10 20 10v24l-20 10-20-10V44z" fill="rgba(157,189,245,0.22)" stroke="#b8d0ff" strokeWidth="1.6" />
          <path d="M56 44l20 10 20-10M76 54v24" stroke="#b8d0ff" strokeWidth="1.6" />
          <path d="M104 68c12-16 24-18 34-8" stroke="#93c5fd" strokeWidth="1.8" strokeDasharray="3 3" strokeLinecap="round" />
          <circle cx="104" cy="68" r="3.5" fill="#93c5fd" />
          <circle cx="138" cy="60" r="4" fill="#c4b5fd" />
          <rect x="162" y="24" width="94" height="32" rx="8" fill="rgba(255,255,255,0.12)" />
          <rect x="172" y="34" width="42" height="5" rx="2.5" fill="rgba(255,255,255,0.78)" />
          <rect x="172" y="44" width="28" height="4" rx="2" fill="rgba(255,255,255,0.42)" />
          <rect x="224" y="34" width="22" height="12" rx="6" fill="#93c5fd" />
          <rect x="162" y="64" width="94" height="32" rx="8" fill="rgba(255,255,255,0.08)" />
          <rect x="172" y="74" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.58)" />
          <rect x="172" y="84" width="32" height="4" rx="2" fill="rgba(255,255,255,0.34)" />
          <rect x="24" y="108" width="232" height="52" rx="10" fill="rgba(16,24,64,0.38)" stroke="rgba(255,255,255,0.14)" />
          <rect x="36" y="122" width="84" height="6" rx="3" fill="rgba(255,255,255,0.74)" />
          <rect x="36" y="136" width="150" height="8" rx="4" fill="rgba(255,255,255,0.14)" />
          <rect x="36" y="136" width="114" height="8" rx="4" fill="url(#shipGrad)" />
          <circle cx="232" cy="134" r="12" fill="rgba(147,197,253,0.22)" stroke="#bfdbfe" strokeWidth="1.4" />
          <path d="M227 134l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <defs>
            <linearGradient id="shipGrad" x1="36" y1="0" x2="150" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#93c5fd" />
              <stop offset="1" stopColor="#c4b5fd" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'hyperstock-ai':
      return (
        <svg viewBox="0 0 280 184" fill="none" className="product-mock-svg" aria-hidden="true">
          <rect x="10" y="10" width="260" height="164" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
          <rect x="24" y="24" width="176" height="30" rx="10" fill="rgba(255,255,255,0.14)" />
          <circle cx="40" cy="39" r="7" fill="#d8b4fe" />
          <rect x="54" y="36" width="124" height="6" rx="3" fill="rgba(255,255,255,0.82)" />
          <rect x="46" y="62" width="210" height="44" rx="10" fill="rgba(24,18,58,0.44)" stroke="rgba(216,180,254,0.34)" />
          <path d="M64 76l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6z" fill="#f3e8ff" />
          <rect x="82" y="75" width="132" height="6" rx="3" fill="rgba(255,255,255,0.84)" />
          <rect x="82" y="87" width="92" height="5" rx="2.5" fill="rgba(216,180,254,0.72)" />
          <rect x="24" y="114" width="232" height="46" rx="10" fill="rgba(255,255,255,0.09)" />
          <rect x="38" y="138" width="12" height="14" rx="3" fill="rgba(216,180,254,0.45)" />
          <rect x="58" y="130" width="12" height="22" rx="3" fill="rgba(216,180,254,0.65)" />
          <rect x="78" y="124" width="12" height="28" rx="3" fill="#d8b4fe" />
          <rect x="98" y="134" width="12" height="18" rx="3" fill="rgba(216,180,254,0.58)" />
          <rect x="118" y="120" width="12" height="32" rx="3" fill="#f3e8ff" />
          <path d="M148 144l20-12 18 6 24-16 26 8" stroke="#f5d0fe" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="236" cy="130" r="3.5" fill="#fff" />
        </svg>
      )

    case 'hyper-pos':
      return (
        <svg viewBox="0 0 280 184" fill="none" className="product-mock-svg" aria-hidden="true">
          <rect x="10" y="10" width="260" height="164" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
          <rect x="24" y="24" width="58" height="46" rx="8" fill="rgba(255,255,255,0.14)" />
          <rect x="34" y="34" width="26" height="14" rx="4" fill="rgba(249,168,212,0.55)" />
          <rect x="34" y="54" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.72)" />
          <rect x="90" y="24" width="58" height="46" rx="8" fill="rgba(255,255,255,0.1)" />
          <rect x="100" y="34" width="26" height="14" rx="4" fill="rgba(244,114,182,0.55)" />
          <rect x="100" y="54" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="24" y="78" width="58" height="46" rx="8" fill="rgba(255,255,255,0.1)" />
          <rect x="34" y="88" width="26" height="14" rx="4" fill="rgba(216,180,254,0.55)" />
          <rect x="34" y="108" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="90" y="78" width="58" height="46" rx="8" fill="rgba(255,255,255,0.14)" />
          <rect x="100" y="88" width="26" height="14" rx="4" fill="rgba(251,191,36,0.45)" />
          <rect x="100" y="108" width="36" height="5" rx="2.5" fill="rgba(255,255,255,0.72)" />
          <rect x="160" y="24" width="96" height="136" rx="10" fill="rgba(38,14,48,0.46)" stroke="rgba(249,168,212,0.32)" />
          <rect x="172" y="38" width="54" height="6" rx="3" fill="#fbcfe8" />
          <rect x="172" y="56" width="72" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <rect x="172" y="70" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.38)" />
          <rect x="172" y="84" width="68" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <line x1="172" y1="104" x2="244" y2="104" stroke="rgba(255,255,255,0.18)" />
          <rect x="172" y="122" width="72" height="24" rx="7" fill="#f472b6" />
          <rect x="188" y="131" width="40" height="6" rx="3" fill="#fff" />
          <rect x="24" y="134" width="124" height="26" rx="8" fill="rgba(255,255,255,0.1)" />
          <circle cx="38" cy="147" r="4" fill="#86efac" />
          <rect x="48" y="144" width="82" height="6" rx="3" fill="rgba(255,255,255,0.78)" />
        </svg>
      )

    case 'hyperstock-inventory':
      return (
        <svg viewBox="0 0 280 184" fill="none" className="product-mock-svg" aria-hidden="true">
          <rect x="10" y="10" width="260" height="164" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
          <rect x="24" y="24" width="150" height="136" rx="10" fill="rgba(16,28,66,0.44)" stroke="rgba(147,197,253,0.28)" />
          <rect x="36" y="38" width="72" height="6" rx="3" fill="#fff" />
          <rect x="36" y="58" width="124" height="20" rx="6" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="68" r="4" fill="#86efac" />
          <rect x="58" y="65" width="76" height="6" rx="3" fill="rgba(255,255,255,0.72)" />
          <rect x="36" y="86" width="124" height="20" rx="6" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="96" r="4" fill="#fde047" />
          <rect x="58" y="93" width="64" height="6" rx="3" fill="rgba(255,255,255,0.72)" />
          <rect x="36" y="114" width="124" height="20" rx="6" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="124" r="4" fill="#93c5fd" />
          <rect x="58" y="121" width="84" height="6" rx="3" fill="rgba(255,255,255,0.72)" />
          <rect x="184" y="24" width="72" height="136" rx="12" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.34)" />
          <rect x="206" y="32" width="28" height="4" rx="2" fill="rgba(255,255,255,0.48)" />
          <rect x="194" y="46" width="52" height="44" rx="7" fill="rgba(16,28,66,0.52)" />
          <path d="M202 58v-6h6M238 58v-6h-6M202 78v6h6M238 78v6h-6" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="200" y1="68" x2="240" y2="68" stroke="#f9a8d4" strokeWidth="1.8" />
          <rect x="196" y="102" width="48" height="6" rx="3" fill="rgba(255,255,255,0.8)" />
          <rect x="196" y="116" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <rect x="196" y="132" width="48" height="16" rx="6" fill="#93c5fd" />
        </svg>
      )

    case 'hyperlook':
      return (
        <svg viewBox="0 0 280 184" fill="none" className="product-mock-svg" aria-hidden="true">
          <rect x="10" y="10" width="260" height="164" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
          <rect x="24" y="24" width="72" height="40" rx="8" fill="rgba(255,255,255,0.13)" />
          <rect x="34" y="34" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.52)" />
          <rect x="34" y="45" width="48" height="8" rx="3" fill="#fff" />
          <rect x="104" y="24" width="72" height="40" rx="8" fill="rgba(255,255,255,0.13)" />
          <rect x="114" y="34" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.52)" />
          <rect x="114" y="45" width="44" height="8" rx="3" fill="#e9d5ff" />
          <rect x="184" y="24" width="72" height="136" rx="10" fill="rgba(28,16,58,0.46)" stroke="rgba(216,180,254,0.3)" />
          <circle cx="220" cy="68" r="22" stroke="rgba(255,255,255,0.16)" strokeWidth="7" />
          <circle cx="220" cy="68" r="22" stroke="#d8b4fe" strokeWidth="7" strokeDasharray="86 140" strokeLinecap="round" />
          <circle cx="220" cy="68" r="22" stroke="#fbcfe8" strokeWidth="7" strokeDasharray="36 140" strokeDashoffset="-92" strokeLinecap="round" />
          <rect x="198" y="106" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.78)" />
          <rect x="198" y="118" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.48)" />
          <rect x="198" y="130" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.64)" />
          <rect x="24" y="74" width="152" height="86" rx="10" fill="rgba(28,16,58,0.4)" />
          <path d="M36 140c18-12 24-30 40-26 16 4 22-22 40-28 16-5 24 8 46-14" stroke="#f3e8ff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M36 140c18-12 24-30 40-26 16 4 22-22 40-28 16-5 24 8 46-14v56H36z" fill="rgba(216,180,254,0.2)" />
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 280 184" fill="none" className="product-mock-svg" aria-hidden="true">
          <rect x="10" y="10" width="260" height="164" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
          <rect x="24" y="28" width="66" height="38" rx="9" fill="rgba(16,28,58,0.48)" stroke="rgba(147,197,253,0.34)" />
          <circle cx="38" cy="47" r="6" fill="#93c5fd" />
          <rect x="50" y="44" width="30" height="6" rx="3" fill="rgba(255,255,255,0.82)" />
          <path d="M90 47h22" stroke="#bfdbfe" strokeWidth="1.8" strokeDasharray="3 3" />
          <rect x="112" y="24" width="70" height="46" rx="10" fill="rgba(147,197,253,0.2)" stroke="#bfdbfe" strokeWidth="1.4" />
          <circle cx="147" cy="40" r="7" fill="#fff" />
          <rect x="128" y="54" width="38" height="5" rx="2.5" fill="#fff" />
          <path d="M182 47h22" stroke="#bfdbfe" strokeWidth="1.8" strokeDasharray="3 3" />
          <rect x="204" y="28" width="52" height="38" rx="9" fill="rgba(16,28,58,0.48)" stroke="rgba(196,181,253,0.34)" />
          <circle cx="230" cy="47" r="8" fill="rgba(134,239,172,0.24)" />
          <path d="M226 47l3 3 5-5.5" stroke="#86efac" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="24" y="84" width="232" height="34" rx="9" fill="rgba(255,255,255,0.12)" />
          <circle cx="40" cy="101" r="5" fill="#93c5fd" />
          <rect x="54" y="95" width="128" height="5" rx="2.5" fill="rgba(255,255,255,0.84)" />
          <rect x="54" y="105" width="84" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
          <rect x="208" y="94" width="34" height="14" rx="7" fill="rgba(134,239,172,0.24)" />
          <rect x="24" y="126" width="232" height="34" rx="9" fill="rgba(255,255,255,0.09)" />
          <circle cx="40" cy="143" r="5" fill="#d8b4fe" />
          <rect x="54" y="137" width="140" height="5" rx="2.5" fill="rgba(255,255,255,0.78)" />
          <rect x="54" y="147" width="96" height="4" rx="2" fill="rgba(255,255,255,0.44)" />
        </svg>
      )
  }
}

export default function ProductsSection({ url }) {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const stageRef = useRef(null)
  const orbOneRef = useRef(null)
  const orbTwoRef = useRef(null)
  const cardRefs = useRef([])

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  const stateRef = useRef({
    offset: 0,
    speedMul: 1,
    isHovered: false,
    isDragging: false,
    dragMoved: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startOffset: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    lockedAxis: null,
    resumeTimer: null,
    inView: false,
    manualTween: null,
    tiltX: 0,
    tiltY: 0,
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // 3D ring layout & continuous ticker
  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    const stageEl = stageRef.current
    if (!sectionEl || !stageEl) return

    const s = stateRef.current
    let stepPx = 312
    let isMobile = false

    const measure = () => {
      const w = stageEl.clientWidth || window.innerWidth
      isMobile = w < 600
      if (w < 440) stepPx = 186
      else if (w < 600) stepPx = 212
      else if (w < 920) stepPx = 278
      else stepPx = 312
    }

    const renderRing = () => {
      const cards = cardRefs.current
      for (let i = 0; i < RING_LEN; i++) {
        const el = cards[i]
        if (!el) continue

        const rel = wrapRel(i - s.offset)
        const dist = Math.abs(rel)
        const focus = Math.max(0, 1 - Math.min(dist, 2.5) / 2.5)
        const easedFocus = focus * focus * (3 - 2 * focus)

        // Proper 3D cylindrical carousel arc
        const x = rel * stepPx
        const z = (isMobile ? 16 : 54) * easedFocus - (1 - easedFocus) * (isMobile ? 150 : 140)
        const y = (1 - easedFocus) * (isMobile ? 12 : 16)
        const rotY = Math.max(-34, Math.min(34, -rel * (isMobile ? 22 : 14)))
        const scale = (isMobile ? 0.72 : 0.8) + (isMobile ? 0.28 : 0.24) * easedFocus
        const isCenter = dist < 0.45

        const cursorRx = isCenter ? s.tiltX : 0
        const cursorRy = isCenter ? s.tiltY : 0

        const opacity =
          dist > 3.1
            ? 0
            : dist > 2.2
              ? (3.1 - dist) * 0.52
              : (isMobile ? 0.2 : 0.5) + (isMobile ? 0.8 : 0.5) * easedFocus
        const zIndex = Math.round(40 - dist * 8)

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(1)}px) rotateY(${(rotY + cursorRy).toFixed(2)}deg) rotateX(${cursorRx.toFixed(2)}deg) scale(${scale.toFixed(4)})`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(zIndex)
        el.style.pointerEvents = opacity > 0.14 ? 'auto' : 'none'

        if (isCenter) el.classList.add('is-center')
        else el.classList.remove('is-center')
      }
    }

    measure()
    renderRing()
    window.addEventListener('resize', measure, { passive: true })
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(stageEl)

    const tick = (_time, deltaMs) => {
      const dt = Math.min(deltaMs || 16.67, 50) / 1000
      const shouldPlay =
        s.inView &&
        !s.isHovered &&
        !s.isDragging &&
        !reducedMotion &&
        !s.manualTween

      const targetMul = shouldPlay ? 1 : 0
      s.speedMul += (targetMul - s.speedMul) * Math.min(1, dt * 6)

      if (s.speedMul > 0.002 && !s.isDragging && !s.manualTween) {
        s.offset += dt * 0.23 * s.speedMul
      }
      renderRing()
    }

    gsap.ticker.add(tick)

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => {
          s.inView = true
        },
        onEnterBack: () => {
          s.inView = true
        },
        onLeave: () => {
          s.inView = false
        },
        onLeaveBack: () => {
          s.inView = false
        },
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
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
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.55,
              clearProps: 'transform,opacity,visibility',
            },
            0
          )
          .from(
            split.lines,
            {
              yPercent: 105,
              duration: 0.78,
              stagger: 0.09,
            },
            0.08
          )
          .from(
            descRef.current,
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.6,
              clearProps: 'transform,opacity,visibility',
            },
            0.26
          )

        gsap.from(stageEl, {
          y: 34,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: stageEl,
            start: 'top 86%',
            once: true,
          },
        })

        gsap.to(orbOneRef.current, {
          yPercent: 16,
          xPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

        gsap.to(orbTwoRef.current, {
          yPercent: -16,
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      })
    }, sectionRef)

    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', measure)
      ro?.disconnect()
      s.manualTween?.kill()
      clearTimeout(s.resumeTimer)
      mm.revert()
      ctx.revert()
    }
  }, [reducedMotion])

  const scheduleResume = () => {
    const s = stateRef.current
    clearTimeout(s.resumeTimer)
    s.resumeTimer = setTimeout(() => {
      s.manualTween = null
    }, 1200)
  }

  const animateToOffset = nextOffset => {
    const s = stateRef.current
    s.manualTween?.kill()
    clearTimeout(s.resumeTimer)
    s.manualTween = gsap.to(s, {
      offset: nextOffset,
      duration: 0.65,
      ease: 'power3.out',
      onComplete: () => {
        s.manualTween = null
      },
    })
    scheduleResume()
  }

  const goToProduct = idx => {
    const s = stateRef.current
    const currentWrapped = ((s.offset % RING_LEN) + RING_LEN) % RING_LEN
    const diffA = wrapRel(idx - currentWrapped)
    const diffB = wrapRel(idx + TOTAL - currentWrapped)
    const bestDiff = Math.abs(diffA) <= Math.abs(diffB) ? diffA : diffB
    animateToOffset(s.offset + bestDiff)
  }

  const onPointerDown = e => {
    // Allow direct clicks on Explore Product links without capturing pointer
    if (e.target.closest('a')) return
    if (e.pointerType === 'mouse' && e.button !== 0) return

    const s = stateRef.current
    s.manualTween?.kill()
    s.manualTween = null
    clearTimeout(s.resumeTimer)
    s.pointerId = e.pointerId
    s.startX = e.clientX
    s.startY = e.clientY
    s.lastX = e.clientX
    s.lastTime = performance.now()
    s.startOffset = s.offset
    s.dragMoved = false
    s.velocity = 0
    s.isDragging = true
    s.lockedAxis = e.pointerType === 'mouse' ? 'x' : null
  }

  const onPointerMove = e => {
    const s = stateRef.current
    const stage = stageRef.current
    if (!stage) return

    if (s.isDragging && s.pointerId === e.pointerId) {
      const dx = e.clientX - s.startX
      const dy = e.clientY - s.startY

      if (!s.lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        if (Math.abs(dy) > Math.abs(dx) * 1.15) {
          s.isDragging = false
          s.pointerId = null
          return
        }
        s.lockedAxis = 'x'
      }

      if (s.lockedAxis !== 'x') return

      if (Math.abs(dx) > 6) {
        s.dragMoved = true
        if (!stage.hasPointerCapture?.(e.pointerId)) {
          stage.setPointerCapture?.(e.pointerId)
        }
      }

      const w = stage.clientWidth || window.innerWidth
      const pxPerCard = w < 440 ? 186 : w < 600 ? 212 : w < 920 ? 278 : 312

      const now = performance.now()
      const dt = Math.max(8, now - s.lastTime)
      const step = (e.clientX - s.lastX) / pxPerCard
      s.velocity = -step / (dt / 1000)
      s.lastX = e.clientX
      s.lastTime = now

      s.offset = s.startOffset - dx / pxPerCard
      return
    }

    // Subtle 3D cursor tilt on desktop hover
    if (e.pointerType === 'mouse' && !reducedMotion) {
      const rect = stage.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      gsap.to(s, {
        tiltY: nx * 5.5,
        tiltX: -ny * 4.5,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }

  const endDrag = e => {
    const s = stateRef.current
    if (!s.isDragging || s.pointerId !== e.pointerId) return
    s.isDragging = false
    s.pointerId = null
    if (stageRef.current?.hasPointerCapture?.(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId)
    }

    if (Math.abs(s.velocity) > 0.25) {
      const momentum = Math.max(-2, Math.min(2, s.velocity * 0.26))
      animateToOffset(Math.round(s.offset + momentum))
    } else if (s.dragMoved) {
      animateToOffset(Math.round(s.offset))
    }
    setTimeout(() => {
      s.dragMoved = false
    }, 60)
  }

  const onMouseLeave = () => {
    const s = stateRef.current
    s.isHovered = false
    gsap.to(s, {
      tiltX: 0,
      tiltY: 0,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const onWheel = e => {
    // Allow horizontal trackpad scroll or Shift+Wheel to glide carousel cleanly
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
    if (!delta) return
    e.preventDefault()
    const s = stateRef.current
    s.manualTween?.kill()
    s.manualTween = null
    s.offset += delta / 260
    scheduleResume()
  }

  const onKeyDown = e => {
    const s = stateRef.current
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      animateToOffset(Math.round(s.offset) + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      animateToOffset(Math.round(s.offset) - 1)
    }
  }

  return (
    <section
      className="products-section"
      ref={sectionRef}
      aria-labelledby="products-heading"
    >
      <div className="products-grain" aria-hidden="true" />
      <div className="products-orb products-orb-1" ref={orbOneRef} aria-hidden="true" />
      <div className="products-orb products-orb-2" ref={orbTwoRef} aria-hidden="true" />

      <div className="wrap products-header" ref={headerRef}>
        <p className="products-eyebrow" ref={kickerRef}>
          OUR PRODUCT ECOSYSTEM
        </p>
        <h2 id="products-heading" className="products-heading" ref={headingRef}>
          Explore Our Powerful Products
        </h2>
        <p className="products-sub" ref={descRef}>
          Discover intelligent solutions designed to simplify operations,
          optimise workflows and accelerate business growth.
        </p>
      </div>

      <div
        className="products-stage"
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Rishvi Hyper Commerce product showcase"
        onKeyDown={onKeyDown}
        onWheel={onWheel}
        onMouseEnter={() => {
          stateRef.current.isHovered = true
        }}
        onMouseLeave={onMouseLeave}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <span className="products-corner products-corner-tl" aria-hidden="true" />
        <span className="products-corner products-corner-tr" aria-hidden="true" />
        <span className="products-corner products-corner-bl" aria-hidden="true" />
        <span className="products-corner products-corner-br" aria-hidden="true" />

        <div className="products-track">
          {RING_ITEMS.map(item => (
            <article
              key={item.ringIdx}
              ref={el => {
                cardRefs.current[item.ringIdx] = el
              }}
              className="product-card"
              style={{
                '--card-grad': item.gradient,
                '--card-glow': item.glow,
              }}
              onClick={e => {
                if (stateRef.current.dragMoved) {
                  e.preventDefault()
                  return
                }
                if (e.target.closest('a')) return
                goToProduct(item.baseIdx)
              }}
            >
              <div className="product-card-top">
                <span className="product-tag">{item.tag}</span>
              </div>

              <div className="product-visual">
                <div className="product-visual-float">
                  <ProductVisual id={item.id} />
                </div>
              </div>

              <div className="product-body">
                <h3 className="product-title">{item.title}</h3>
                <p className="product-desc">{item.description}</p>
                <a
                  className="product-link"
                  href={url(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Product
                  <ArrowRight size={16} strokeWidth={2.2} className="product-arrow" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
