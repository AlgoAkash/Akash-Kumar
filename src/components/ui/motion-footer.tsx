import type { ComponentPropsWithoutRef } from 'react'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail } from 'lucide-react'
import { cn } from '../../lib/utils.js'

const copyrightYear = new Date().getFullYear()

const contactLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/AlgoAkash',
    icon: (
      <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/akash-kumar-b98393286/',
    icon: <span className="grid size-4 place-items-center rounded-xs bg-current" aria-hidden="true"><span className="text-xs leading-none text-neutral-950">in</span></span>,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/akashpvt810/',
    icon: (
      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  { label: 'Email', href: 'mailto:akashkparcha914@gmail.com', icon: <Mail size={16} aria-hidden="true" /> },
]

function MagneticLink({ className, href, ...props }: ComponentPropsWithoutRef<'a'>) {
  const ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const link = ref.current
    const hitArea = link?.parentElement
    if (!link || !hitArea) return

    const motion = gsap.matchMedia()
    motion.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const moveX = gsap.quickTo(link, 'x', { duration: 0.4, ease: 'power2.out' })
      const moveY = gsap.quickTo(link, 'y', { duration: 0.4, ease: 'power2.out' })
      const move = (event: PointerEvent) => {
        const rect = hitArea.getBoundingClientRect()
        moveX((event.clientX - rect.left - rect.width / 2) * 0.35)
        moveY((event.clientY - rect.top - rect.height / 2) * 0.35)
      }

      function reset() {
        moveX(0)
        moveY(0)
      }

      hitArea.addEventListener('pointermove', move)
      hitArea.addEventListener('pointerleave', reset)

      return () => {
        hitArea.removeEventListener('pointermove', move)
        hitArea.removeEventListener('pointerleave', reset)
      }
    })
    return () => motion.revert()
  }, [])

  return (
    <span className="inline-flex">
      <a
        ref={ref}
        href={href || undefined}
        role={href ? undefined : 'link'}
        aria-disabled={href ? undefined : true}
        className={cn('footer-glass-pill inline-flex min-h-11 touch-manipulation items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold sm:px-6', className)}
        {...props}
      />
    </span>
  )
}

function MarqueeItem() {
  return (
    <div className="flex shrink-0 items-center gap-10 px-5">
      <span>Akash Kumar</span><span className="text-emerald-300">✦</span>
      <span>Personal Portfolio</span><span className="text-emerald-300">✦</span>
      <span>Interactive Web Experiences</span><span className="text-emerald-300">✦</span>
    </div>
  )
}

export function CinematicFooter() {
  const wrapper = useRef<HTMLDivElement>(null)
  const watermark = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const links = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!wrapper.current) return
    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const scrollTrigger = {
        trigger: wrapper.current,
        start: 'top 85%',
        end: 'bottom bottom',
        scrub: 1,
      }

      gsap.from(watermark.current, { y: '10vh', scale: 0.8, opacity: 0, scrollTrigger })
      gsap.from([heading.current, links.current], { y: 32, opacity: 0, stagger: 0.15, scrollTrigger })
    })

    return () => motion.revert()
  }, [])

  return (
    <div id="contact" ref={wrapper}>
      <footer className="cinematic-footer-wrapper relative isolate flex min-h-[max(28rem,100svh)] flex-col overflow-hidden bg-neutral-950 text-foreground" aria-labelledby="footer-title">
        <div className="footer-aurora animate-footer-breathe pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[80px]" aria-hidden="true" />
        <div className="footer-bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-6 -z-10 text-center" aria-hidden="true">
          <div ref={watermark} className="footer-giant-bg-text select-none whitespace-nowrap">AKASH</div>
        </div>

        <div className="absolute inset-x-0 top-6 sm:top-10 -rotate-2 scale-105 overflow-hidden border-y border-white/10 bg-black/60 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-stone-300" aria-hidden="true">
          <div className="animate-footer-scroll-marquee flex w-max">
            {Array.from({ length: 8 }, (_, index) => <MarqueeItem key={index} />)}
          </div>
        </div>

        <div className="page-gutters mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center py-10 pt-24 text-center">
          <h2 ref={heading} id="footer-title" className="footer-text-glow text-[clamp(2.5rem,8vw,6rem)] font-black tracking-tight">
            Let’s connect.
          </h2>
          <div ref={links} className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8 sm:gap-3">
            {contactLinks.map(({ label, href, icon }) => (
              <MagneticLink
                key={label}
                href={href}
                className="items-center gap-2"
              >
                {icon} {label}
              </MagneticLink>
            ))}
          </div>
        </div>

        <div className="page-gutters mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 pb-[max(1rem,env(safe-area-inset-bottom,0px))] text-sm text-stone-400 sm:pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]">
          <span>© {copyrightYear} Akash Kumar</span>
          <MagneticLink href="#hero-title">Back to top <span className="ml-2" aria-hidden="true">↑</span></MagneticLink>
        </div>
      </footer>
    </div>
  )
}
