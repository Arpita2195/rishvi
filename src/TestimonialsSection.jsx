import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import * as d from './data'

gsap.registerPlugin(ScrollTrigger, SplitText)

const PASTEL_GRADIENTS = [
  'linear-gradient(145deg, #F5EEFF 0%, #E8DCFF 50%, #FCE8F5 100%)',
  'linear-gradient(145deg, #EEF3FF 0%, #E0E8FF 52%, #F1EAFF 100%)',
  'linear-gradient(145deg, #FDF0F7 0%, #F4E5FF 50%, #EAEBFF 100%)',
  'linear-gradient(145deg, #EDF4FF 0%, #E9E2FF 52%, #FAEBF6 100%)',
  'linear-gradient(145deg, #F6EEFF 0%, #EAE2FF 48%, #E6EFFF 100%)',
  'linear-gradient(145deg, #FCEEF6 0%, #F2E7FF 50%, #E9F0FF 100%)',
]

function initialsOf(name) {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

function wrapIndex(n, total) {
  return ((Math.round(n) % total) + total) % total
}

function continuousOffset(index, pos, total) {
  let rel = (((index - pos) % total) + total) % total
  if (rel > total / 2) rel -= total
  return rel
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function computeFanPose(rel, stageWidth, hoverX, hoverY) {
  const abs = Math.abs(rel)
  const compact = stageWidth < 640
  const tablet = stageWidth >= 640 && stageWidth < 1024

  // Slightly tighter horizontal spacing than card width creates natural overlap
  const unitX = compact
    ? Math.min(245, stageWidth * 0.64)
    : tablet
      ? 265
      : Math.min(312, stageWidth * 0.245)

  // Slight compression on the outer tier for a wide circular fan silhouette
  const x = rel * unitX * (1 - Math.min(abs, 2.5) * 0.045)
  const dropBase = compact ? 22 : tablet ? 28 : 30
  const y = abs * abs * dropBase * 0.88

  const rotZ = rel * (compact ? 7 : 9.5)
  const rotY = -rel * (compact ? 8 : 11)
  const scale = Math.max(0.7, 1 - abs * (compact ? 0.11 : 0.095))
  const z = -abs * abs * 36

  // Fade out smoothly before crossing the invisible ±3 seam at the back
  const fadeStart = compact ? 1.15 : 1.75
  const fadeEnd = compact ? 2.15 : 2.65
  const opacity = 1 - smoothstep(fadeStart, fadeEnd, abs)

  // Subtle cursor-follow 3D tilt (strongest on the active center card)
  const centerWeight = Math.max(0, 1 - abs)
  const tiltY = hoverX * 4.5 * centerWeight
  const tiltX = -hoverY * 3.5 * centerWeight
  const parallaxX = -hoverX * 10 * (0.4 + centerWeight * 0.6)

  const zIndex = Math.round(20 - abs * 4)

  return {
    x: x + parallaxX,
    y,
    z,
    rotationZ: rotZ,
    rotationY: rotY + tiltY,
    rotationX: tiltX,
    scale,
    opacity,
    zIndex,
  }
}

export default function TestimonialsSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const stageRef = useRef(null)
  const slotRefs = useRef([])

  const total = d.quotes.length
  const [active, setActive] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  // Mutable animation state (no React re-renders during 60fps drag/momentum)
  const animRef = useRef({
    pos: 0,
    hoverX: 0,
    hoverY: 0,
    stageWidth: 1200,
    tween: null,
    hoverTween: null,
    activeIdx: 0,
  })

  const dragRef = useRef({
    pointerId: null,
    startX: 0,
    startY: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
    lockedAxis: null, // 'x' | 'y' | null
    suppressClick: false,
  })

  const applyFan = useCallback(() => {
    const { pos, hoverX, hoverY, stageWidth } = animRef.current
    const slots = slotRefs.current
    for (let i = 0; i < total; i++) {
      const el = slots[i]
      if (!el) continue
      const rel = continuousOffset(i, pos, total)
      const pose = computeFanPose(rel, stageWidth, hoverX, hoverY)
      gsap.set(el, {
        x: pose.x,
        y: pose.y,
        z: pose.z,
        rotationZ: pose.rotationZ,
        rotationY: pose.rotationY,
        rotationX: pose.rotationX,
        scale: pose.scale,
        opacity: pose.opacity,
        zIndex: pose.zIndex,
        force3D: true,
      })
      el.style.pointerEvents = pose.opacity > 0.15 ? 'auto' : 'none'
    }

    const nearest = wrapIndex(pos, total)
    if (nearest !== animRef.current.activeIdx) {
      animRef.current.activeIdx = nearest
      setActive(nearest)
    }
  }, [total])

  const animateToPos = useCallback(
    (targetPos, duration = 0.68) => {
      if (animRef.current.tween) animRef.current.tween.kill()

      if (reducedMotion) {
        animRef.current.pos = targetPos
        applyFan()
        return
      }

      animRef.current.tween = gsap.to(animRef.current, {
        pos: targetPos,
        duration,
        ease: 'power3.out',
        onUpdate: applyFan,
        onComplete: () => {
          // Keep pos bounded cleanly near 0..total-1 while idle
          const wrapped = wrapIndex(animRef.current.pos, total)
          animRef.current.pos = wrapped
          applyFan()
        },
      })
    },
    [applyFan, reducedMotion, total]
  )

  const goToIndex = useCallback(
    targetIdx => {
      const currentPos = animRef.current.pos
      const rel = continuousOffset(targetIdx, currentPos, total)
      animateToPos(currentPos + rel, 0.7)
    },
    [animateToPos, total]
  )

  const stepBy = useCallback(
    delta => {
      const nearest = Math.round(animRef.current.pos)
      animateToPos(nearest + delta, 0.62)
    },
    [animateToPos]
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Auto-advance every few seconds; pauses on hover/focus/drag, off-screen and hidden tabs
  useEffect(() => {
    const stage = stageRef.current
    const section = sectionRef.current
    if (!stage || !section || reducedMotion) return
    const AUTOPLAY_MS = 7000
    const paused = { hover: false, focus: false, visible: false }
    let timer = 0
    const tick = () => {
      if (paused.hover || paused.focus || !paused.visible || document.hidden) return
      if (dragRef.current.pointerId !== null) return
      stepBy(1)
    }
    const start = () => {
      clearInterval(timer)
      timer = setInterval(tick, AUTOPLAY_MS)
    }
    const onEnter = () => { paused.hover = true }
    const onLeave = () => { paused.hover = false; start() }
    const onFocusIn = () => { paused.focus = true }
    const onFocusOut = () => { paused.focus = false; start() }
    const onDown = () => { start() }
    stage.addEventListener('pointerenter', onEnter)
    stage.addEventListener('pointerleave', onLeave)
    stage.addEventListener('focusin', onFocusIn)
    stage.addEventListener('focusout', onFocusOut)
    stage.addEventListener('pointerup', onDown)
    const io = new IntersectionObserver(
      ([entry]) => { paused.visible = entry.isIntersecting },
      { threshold: 0.35 }
    )
    io.observe(section)
    start()
    return () => {
      clearInterval(timer)
      io.disconnect()
      stage.removeEventListener('pointerenter', onEnter)
      stage.removeEventListener('pointerleave', onLeave)
      stage.removeEventListener('focusin', onFocusIn)
      stage.removeEventListener('focusout', onFocusOut)
      stage.removeEventListener('pointerup', onDown)
    }
  }, [reducedMotion, stepBy])

  // Track stage width for responsive fan spacing
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const syncWidth = () => {
      animRef.current.stageWidth = el.clientWidth || window.innerWidth
      applyFan()
    }
    syncWidth()
    const ro = new ResizeObserver(syncWidth)
    ro.observe(el)
    return () => ro.disconnect()
  }, [applyFan])

  // Initial scroll reveal for header + fan cards
  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    applyFan()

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
          { y: 14, autoAlpha: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' },
          0
        )
          .from(split.lines, { yPercent: 105, duration: 0.75, stagger: 0.09 }, 0.08)
          .from(
            subRef.current,
            { y: 14, autoAlpha: 0, duration: 0.55, clearProps: 'transform,opacity,visibility' },
            0.22
          )

        gsap.from(stageRef.current, {
          y: 28,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 86%',
            once: true,
          },
        })
      })
    }, sectionRef)

    const animState = animRef.current
    return () => {
      if (animState.tween) animState.tween.kill()
      if (animState.hoverTween) animState.hoverTween.kill()
      mm.revert()
      ctx.revert()
    }
  }, [applyFan])

  const pxPerCard = () => {
    const w = animRef.current.stageWidth
    return w < 640 ? Math.min(240, w * 0.65) : w < 1024 ? 260 : 300
  }

  const onPointerDown = e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const stage = stageRef.current
    if (!stage) return

    if (animRef.current.tween) {
      animRef.current.tween.kill()
      animRef.current.tween = null
    }

    const now = performance.now()
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: animRef.current.pos,
      lastX: e.clientX,
      lastTime: now,
      velocity: 0,
      moved: false,
      lockedAxis: e.pointerType === 'mouse' ? 'x' : null,
      suppressClick: false,
    }
  }

  const onPointerMove = e => {
    const stage = stageRef.current
    if (!stage) return

    const dState = dragRef.current

    // Active drag tracking (mouse or touch)
    if (dState.pointerId === e.pointerId) {
      const dx = e.clientX - dState.startX
      const dy = e.clientY - dState.startY

      // For touch, disambiguate vertical page scroll vs horizontal fan swipe
      if (!dState.lockedAxis) {
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
          if (Math.abs(dx) >= Math.abs(dy)) {
            dState.lockedAxis = 'x'
            stage.setPointerCapture?.(e.pointerId)
            setIsDragging(true)
          } else {
            dState.lockedAxis = 'y'
            dState.pointerId = null
            return
          }
        } else {
          return
        }
      }

      if (dState.lockedAxis === 'x') {
        if (Math.abs(dx) > 6 && !dState.moved) {
          dState.moved = true
          dState.suppressClick = true
          if (e.pointerType === 'mouse') {
            stage.setPointerCapture?.(e.pointerId)
            setIsDragging(true)
          }
        }

        const now = performance.now()
        const dt = Math.max(8, now - dState.lastTime)
        const instVel = (e.clientX - dState.lastX) / dt // px per ms
        dState.velocity = dState.velocity * 0.65 + instVel * 0.35
        dState.lastX = e.clientX
        dState.lastTime = now

        animRef.current.pos = dState.startPos - dx / pxPerCard()
        applyFan()
      }
      return
    }

    // Subtle cursor-follow tilt while hovering over desktop stage
    if (e.pointerType === 'mouse' && !reducedMotion) {
      const rect = stage.getBoundingClientRect()
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1))

      if (animRef.current.hoverTween) animRef.current.hoverTween.kill()
      animRef.current.hoverTween = gsap.to(animRef.current, {
        hoverX: nx,
        hoverY: ny,
        duration: 0.45,
        ease: 'power2.out',
        onUpdate: applyFan,
      })
    }
  }

  const finishDrag = e => {
    const dState = dragRef.current
    if (dState.pointerId !== e.pointerId) return

    const stage = stageRef.current
    if (stage?.hasPointerCapture?.(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId)
    }

    const wasMoved = dState.moved
    const velocity = dState.velocity // px/ms
    dState.pointerId = null
    setIsDragging(false)

    if (!wasMoved) return

    // Momentum throw projection + smooth snap to nearest card
    const throwCards = Math.max(-2, Math.min(2, (-velocity * 240) / pxPerCard()))
    const projected = animRef.current.pos + throwCards
    const snapTarget = Math.round(projected)
    const dist = Math.abs(snapTarget - animRef.current.pos)
    const duration = Math.max(0.45, Math.min(0.85, 0.45 + dist * 0.2))

    animateToPos(snapTarget, duration)

    requestAnimationFrame(() => {
      dragRef.current.suppressClick = false
    })
  }

  const onPointerLeave = e => {
    if (dragRef.current.pointerId === e.pointerId) {
      finishDrag(e)
    }
    if (e.pointerType === 'mouse' && !reducedMotion) {
      if (animRef.current.hoverTween) animRef.current.hoverTween.kill()
      animRef.current.hoverTween = gsap.to(animRef.current, {
        hoverX: 0,
        hoverY: 0,
        duration: 0.6,
        ease: 'power3.out',
        onUpdate: applyFan,
      })
    }
  }

  const onKeyDown = e => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      stepBy(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      stepBy(1)
    }
  }

  return (
    <section
      className="testimonials-section"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
    >
      <div className="wrap">
        <div className="testimonials-header" ref={headerRef}>
          <p className="testimonials-kicker" ref={kickerRef}>
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="testimonials-heading"
            ref={headingRef}
          >
            What Our Customers Say About Us
          </h2>
          <p className="testimonials-sub" ref={subRef}>
            Read what our clients have to say about their experience and success
            with us.
          </p>
        </div>
      </div>

      <div
        className={`testimonials-stage${isDragging ? ' is-dragging' : ''}`}
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer testimonials"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={onPointerLeave}
      >
        <div className="testimonials-deck">
          {d.quotes.map(([author, quote], idx) => {
            const rel = continuousOffset(idx, active, total)
            const isActive = rel === 0
            const isVisibleSide = Math.abs(rel) === 1 || Math.abs(rel) === 2
            const bg = PASTEL_GRADIENTS[idx % PASTEL_GRADIENTS.length]

            return (
              <div
                key={author}
                className={`testimonial-slot${isActive ? ' is-active' : ''}`}
                aria-hidden={!isActive && !isVisibleSide}
                ref={el => {
                  slotRefs.current[idx] = el
                }}
              >
                <figure
                  className="testimonial-card"
                  style={{ '--card-gradient': bg }}
                  onClick={() => {
                    if (dragRef.current.suppressClick) return
                    if (!isActive && isVisibleSide) goToIndex(idx)
                  }}
                >
                  <div className="testimonial-card-top">
                    <span className="testimonial-quote-icon" aria-hidden="true">
                      <Quote size={18} strokeWidth={2.1} />
                    </span>
                  </div>

                  <blockquote className="testimonial-text">{quote}</blockquote>

                  <figcaption className="testimonial-author">
                    <span className="testimonial-avatar" aria-hidden="true">
                      {initialsOf(author)}
                    </span>
                    <span className="testimonial-name">{author}</span>
                  </figcaption>
                </figure>
              </div>
            )
          })}
        </div>
      </div>

      <div className="testimonials-controls">
        <button
          type="button"
          className="testimonials-nav-btn"
          onClick={() => stepBy(-1)}
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <div
          className="testimonials-ticks"
          role="tablist"
          aria-label="Choose a testimonial"
        >
          {d.quotes.map(([author], idx) => (
            <button
              key={author}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Show testimonial from ${author}`}
              className={`testimonials-tick${idx === active ? ' is-active' : ''}`}
              onClick={() => goToIndex(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="testimonials-nav-btn"
          onClick={() => stepBy(1)}
          aria-label="Next testimonial"
        >
          <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
