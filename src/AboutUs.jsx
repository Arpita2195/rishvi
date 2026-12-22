import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function AboutUs({ url }) {
  const sectionRef = useRef(null)
  const copyRef = useRef(null)
  const kickerRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const videoRevealRef = useRef(null)
  const videoParallaxRef = useRef(null)
  const videoRef = useRef(null)

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [inView, setInView] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  const saveData =
    typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData)

  // Listen to prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Lazy-load video near viewport & pause playback when outside viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el || reducedMotion || saveData) return

    const loadObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true)
          loadObs.disconnect()
        }
      },
      { rootMargin: '250px 0px' }
    )

    const playObs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    )

    loadObs.observe(el)
    playObs.observe(el)

    return () => {
      loadObs.disconnect()
      playObs.disconnect()
    }
  }, [reducedMotion, saveData])

  // Sync play/pause with viewport visibility
  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoadVideo || reducedMotion || saveData || videoError) return
    if (inView) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [inView, shouldLoadVideo, reducedMotion, saveData, videoError])

  // GSAP ScrollTrigger reveal + subtle parallax
  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 769px)',
        },
        ({ conditions: { motion, desktop } }) => {
          if (!motion) return

          const split = SplitText.create(headingRef.current, {
            type: 'lines',
            mask: 'lines',
          })

          const textTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: {
              trigger: copyRef.current,
              start: 'top 82%',
              once: true,
            },
            onComplete: () => split.revert(),
          })

          textTl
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
              0.36
            )

          // Video stage gently fades in and scales from 1.04 to 1
          gsap.fromTo(
            videoRevealRef.current,
            { autoAlpha: 0, scale: 1.04 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 1.05,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: videoRevealRef.current,
                start: 'top 84%',
                once: true,
              },
            }
          )

          // Very subtle scroll-based parallax on inner media layer
          if (desktop) {
            gsap.fromTo(
              videoParallaxRef.current,
              { yPercent: -3, scale: 1.05 },
              {
                yPercent: 3,
                scale: 1.08,
                ease: 'none',
                scrollTrigger: {
                  trigger: sectionEl,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.8,
                },
              }
            )
          }
        }
      )
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  const showVideo = shouldLoadVideo && !reducedMotion && !saveData && !videoError

  const organicPath =
    'M 0.34,0.06 C 0.48,0.00 0.66,0.01 0.80,0.05 C 0.93,0.09 0.99,0.22 0.98,0.38 C 0.97,0.56 0.96,0.78 0.83,0.91 C 0.72,0.99 0.56,0.88 0.43,0.85 C 0.30,0.82 0.21,0.95 0.11,0.90 C 0.01,0.85 0.01,0.65 0.13,0.45 C 0.23,0.29 0.22,0.11 0.34,0.06 Z'

  return (
    <section
      className="about-section"
      ref={sectionRef}
      aria-labelledby="about-us-heading"
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="about-clip-defs"
        focusable="false"
      >
        <defs>
          <clipPath id="about-organic-clip" clipPathUnits="objectBoundingBox">
            <path d={organicPath} />
          </clipPath>
        </defs>
      </svg>

      <div className="wrap about-grid">
        <div className="about-copy" ref={copyRef}>
          <p className="about-kicker" ref={kickerRef}>
            About us
          </p>
          <h2 id="about-us-heading" className="about-heading" ref={headingRef}>
            We provide additional services that will grow your business
          </h2>
          <p className="about-desc" ref={descRef}>
            Provide Solutions to improve upon and exploit the weaknesses of
            businesses to assure increased productivity and efficiency in
            resources utilization hence a steady growth.
          </p>
          <div className="about-actions" ref={ctaRef}>
            <a className="about-btn" href={url('/about-us/')}>
              About Us
              <ArrowRight
                className="about-btn-arrow"
                size={17}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-glow" aria-hidden="true" />
          <div className="about-shape-echo" aria-hidden="true" />
          <div className="about-video-shadow">
            <div className="about-video-stage" ref={videoRevealRef}>
              <div className="about-video-parallax" ref={videoParallaxRef}>
                <picture>
                  <source srcSet="/about-poster.webp" type="image/webp" />
                  <img
                    src="/about-poster.jpg"
                    alt="Team collaborating around a laptop in an office"
                    width="1024"
                    height="576"
                    loading="lazy"
                    className="about-poster-img"
                  />
                </picture>

                {showVideo && (
                  <video
                    ref={videoRef}
                    src="/about-team.mp4"
                    poster="/about-poster.webp"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    aria-hidden="true"
                    className={`about-video${videoReady ? ' is-ready' : ''}`}
                    onCanPlay={() => {
                      setVideoReady(true)
                      if (inView) {
                        videoRef.current?.play().catch(() => {})
                      }
                    }}
                    onError={() => setVideoError(true)}
                  />
                )}
              </div>
              <div className="about-video-scrim" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
