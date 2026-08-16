import { useEffect, useState } from 'react'
import { Menu, X, Terminal } from './icons'

const LINKS = [
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'experience', label: 'experience' },
  { id: 'contact', label: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'glass border-b border-slate-800/80' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="flex items-center gap-2 font-mono text-sm font-medium text-slate-100">
          <Terminal size={16} className="text-cyan-400" />
          <span>
            ilyos<span className="text-cyan-400">@</span>orolov<span className="text-slate-600">:~$</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 font-mono text-sm text-slate-400 md:flex">
          {LINKS.map((l, i) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="group relative transition-colors hover:text-cyan-400"
              >
                <span className="text-slate-600">0{i + 1}.</span> {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
          ))}
        </ul>

        <a
          href="mailto:ilyosorolov23@gmail.com"
          className="hidden rounded border border-cyan-400/40 px-4 py-1.5 font-mono text-xs text-cyan-400 transition-all hover:border-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] md:inline-block"
        >
          say_hello()
        </a>

        <button
          className="text-slate-300 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-slate-800 px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4 font-mono text-sm text-slate-300">
            {LINKS.map((l, i) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="hover:text-cyan-400">
                  <span className="text-slate-600">0{i + 1}.</span> {l.label}
                </button>
              </li>
            ))}
            <li>
              <a href="mailto:ilyosorolov23@gmail.com" className="text-cyan-400">
                say_hello()
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
