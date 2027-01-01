import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const cinematic =
  '(min-width: 960px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)'
export function useStoryMotion(root: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia(root)
    mm.add(
      '(pointer: fine) and (hover: hover) and (min-width: 960px) and (prefers-reduced-motion: no-preference)',
      () => {
        const glow = root.current?.querySelector<HTMLElement>('.cursor-blush')
        if (!glow || navigator.maxTouchPoints > 0) return
        const x = gsap.quickTo(glow, 'x', { duration: 0.48, ease: 'power3.out' })
        const y = gsap.quickTo(glow, 'y', { duration: 0.48, ease: 'power3.out' })
        const hide = () => {
          glow.style.opacity = '0'
        }
        const move = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return
          x(e.clientX)
          y(e.clientY)
          glow.style.opacity = '1'
        }
        window.addEventListener('pointermove', move, { passive: true })
        document.documentElement.addEventListener('pointerleave', hide)
        return () => {
          window.removeEventListener('pointermove', move)
          document.documentElement.removeEventListener('pointerleave', hide)
          hide()
        }
      },
    )
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.curtain div',
        { scaleY: 0.12 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'top 48%', scrub: true },
        },
      )
      gsap.from('.finale .measure > *', {
        y: 24,
        opacity: 0,
        duration: 0.48,
        stagger: 0.095,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.finale', start: 'top 99%', once: true },
      })
    })
    mm.add(cinematic, () => {
      gsap.to('.opening > img', {
        yPercent: 4,
        scale: 1.045,
        ease: 'none',
        scrollTrigger: { trigger: '.opening', start: 'top top', end: 'bottom top', scrub: true },
      })
      const palette = getComputedStyle(root.current!)
      gsap
        .timeline({
          scrollTrigger: {
            trigger: '#story',
            start: 'top 76px',
            end: 'bottom bottom',
            scrub: true,
          },
          defaults: { ease: 'sine.inOut' },
        })
        .fromTo(
          '.fold-sheet',
          { rotation: -7, rotationY: -10, scale: 0.91 },
          { rotation: 0, rotationY: 0, scale: 1, duration: 1 },
          0,
        )
        .fromTo('.fold-top', { rotationX: -180 }, { rotationX: 0, duration: 0.49 }, 0.07)
        .fromTo('.fold-bottom', { rotationX: 180 }, { rotationX: 0, duration: 0.47 }, 0.42)
        .fromTo('.fold-sheet', { '--crease': 0.28 }, { '--crease': 0.045, duration: 0.24 }, 0.76)
      gsap
        .timeline({
          scrollTrigger: { trigger: '.turn', start: 'top 89%', end: 'top 12%', scrub: true },
        })
        .from('.paper', { rotation: 4, y: 34, duration: 1 }, 0)
        .to('.journey', { backgroundColor: palette.getPropertyValue('--mint'), duration: 1 }, 0)
      gsap.from('.phone', {
        y: 30,
        scrollTrigger: { trigger: '#reminder', start: 'top 85%', end: 'top 40%', scrub: true },
      })
      gsap.from('.permissions', {
        y: 48,
        scrollTrigger: { trigger: '#care', start: 'top 85%', end: 'top 35%', scrub: true },
      })
      gsap.from('.channel-preview', {
        x: 50,
        scrollTrigger: { trigger: '#channels', start: 'top 90%', end: 'top 40%', scrub: true },
      })
      gsap.from('.ending img', {
        scale: 1.09,
        scrollTrigger: {
          trigger: '.ending',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      })
    })
    return () => mm.revert()
  }, [root])
}

export function useFrames(count: number, initial = 0) {
  const target = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState(initial)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add(cinematic, () => {
      let previous = -1
      const update = (t: ScrollTrigger) => {
        const next = Math.min(count - 1, Math.floor(t.progress * count))
        if (next !== previous) {
          previous = next
          setFrame(next)
        }
      }
      const trigger = ScrollTrigger.create({
        trigger: target.current,
        start: 'top 76px',
        end: 'bottom bottom',
        onUpdate: update,
        onRefresh: update,
      })
      update(trigger)
      return () => setFrame(initial)
    })
    return () => media.revert()
  }, [count, initial])
  return { target, frame, setFrame }
}
