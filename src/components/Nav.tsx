import { useEffect, useState } from 'react'
import { Brand } from './Brand'

const links = [
  { href: '#games', label: 'Games' },
  { href: '#studio', label: 'Studio' },
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors ${
          open ? 'bg-[#090b10]' : scrolled ? 'nav-blur' : ''
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 md:px-8">
          <Brand compact />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-[0.82rem] font-medium tracking-[0.18em] text-mist uppercase transition-colors hover:text-champagne"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="icon-btn inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="flex flex-col gap-1.5">
              <span className={`block h-px w-5 bg-ivory transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-px w-5 bg-ivory transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </header>
      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-x-0 top-[4.5rem] bottom-0 z-50 bg-[#090b10] px-5 py-8 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg tracking-[0.16em] text-ivory uppercase"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </>
  )
}
