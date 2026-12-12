'use client'

import { useEffect, useState } from 'react'
import { nav } from '@/lib/site'
import SocialLinks from '@/components/SocialLinks'
import { LOGO } from '@/lib/images'

type Ink = { bg: string; fg: string }

const first: Ink = { bg: 'var(--accent-500)', fg: 'var(--paper)' }

// Feste Kopfzeile, die Grund und Schrift des Kapitels darunter annimmt
export default function Header() {
  const [ink, setInk] = useState<Ink>(first)

  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-bg]'))
    let frame = 0

    function update() {
      frame = 0
      const line = 40
      const hit = chapters.find((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= line && r.bottom > line
      })
      if (hit) setInk({ bg: hit.dataset.bg!, fg: hit.dataset.fg! })
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      style={{
        backgroundColor: ink.bg,
        color: ink.fg,
        borderBottom: '1px solid color-mix(in srgb, currentColor 18%, transparent)',
        transition: 'background-color 200ms ease, color 200ms ease',
      }}
    >
      <div className="container-page flex h-header items-center justify-between gap-5">
        <a href="#top" className="flex items-center gap-3 font-display text-xl font-semibold uppercase leading-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="header-logo" src={LOGO} alt="" width={44} height={44} className="h-[44px] w-[44px] rounded-full bg-paper" />
          {/* Auf dem Handy und bei mittlerer Breite neben dem Menü reicht das Logo; der Name bleibt für Screenreader erhalten */}
          <span className="sr-only whitespace-nowrap sm:not-sr-only md:sr-only lg:not-sr-only">DJ Akki</span>
        </a>
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-5 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link decoration-transparent hover:decoration-current">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* Bei mittlerer Breite braucht das Menü den Platz; die Links stehen dann im Footer */}
          <SocialLinks className="md:hidden lg:flex" />
          <a
            href="#kontakt"
            className="btn btn-sm whitespace-nowrap"
            style={{ backgroundColor: ink.fg, color: ink.bg, transition: 'background-color 200ms ease, color 200ms ease, transform 160ms var(--ease-out)' }}
          >
            Termin anfragen
          </a>
        </div>
      </div>
    </header>
  )
}
