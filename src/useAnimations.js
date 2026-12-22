import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(ScrollTrigger, SplitText)

export default function useAnimations(ref) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref)
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 901px)' }, ({ conditions: { motion, wide } }) => {
      if (!motion) return
      const q = gsap.utils.selector(ref)
      const all = gsap.utils.toArray
      const at = (trigger, start = 'top 82%') => ({ trigger, start, once: true })
      const side = x => (wide ? x : 0)

      // Section headings: masked line reveal
      all(q('h2:not(.services-heading):not(.about-heading):not(.clients-heading)')).forEach(h => {
        const s = SplitText.create(h, { type: 'lines', mask: 'lines' })
        gsap.from(s.lines, { yPercent: 105, stagger: .09, duration: .8, ease: 'power3.out', scrollTrigger: at(h, 'top 88%') })
      })
      all(q('.kicker:not(.hero-kicker), .title > p:last-child, .split .head > p:not(.kicker), .head > .btn')).forEach(el =>
        gsap.from(el, { y: 20, autoAlpha: 0, duration: .6, clearProps: 'all', scrollTrigger: at(el, 'top 90%') }))

      // Images wipe up
      all(q('section:not(.hero) .frame, .cert')).forEach(el =>
        gsap.from(el, { clipPath: 'inset(100% 0 0 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: at(el) }))

      // Lists: services and testimonials enter from both sides, news from the left
      all(q('.rows .card, .quotes .card')).forEach((el, i) =>
        gsap.from(el, { x: side(i % 2 ? 60 : -60), y: 30, autoAlpha: 0, duration: .8, ease: 'power3.out', clearProps: 'all', scrollTrigger: at(el, 'top 90%') }))
      all(q('.news .card, details')).forEach(el =>
        gsap.from(el, { x: side(-50), autoAlpha: 0, duration: .7, clearProps: 'all', scrollTrigger: at(el, 'top 90%') }))
      all(q('.two.stagger')).forEach(g =>
        gsap.from(g.children, { y: 50, autoAlpha: 0, stagger: .15, clearProps: 'all', scrollTrigger: at(g) }))

      // Call to action grows to full size as you scroll to it
      gsap.from(q('.cta'), { scale: .88, borderRadius: 40, ease: 'none', scrollTrigger: { trigger: q('.cta')[0], start: 'top bottom', end: 'top 45%', scrub: true } })

      // Circle that keeps moving on its own
      gsap.to(q(".orb"), { x: 60, y: -40, scale: 1.08, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" })

      // Reading progress bar
      gsap.fromTo(q('.progress'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } })
    })
    const refresh = () => ScrollTrigger.refresh()
    addEventListener('load', refresh)
    ref.current.addEventListener('toggle', refresh, true)
    const el = ref.current
    return () => { removeEventListener('load', refresh); el.removeEventListener('toggle', refresh, true); mm.revert() }
  }, [ref])
}
