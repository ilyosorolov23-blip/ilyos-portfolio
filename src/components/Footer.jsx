export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-xs text-slate-600 sm:flex-row">
        <p>© {new Date().getFullYear()} Ilyos O'ralov. Built with React, Tailwind & Framer Motion.</p>
        <p className="text-slate-700">Tashkent, Uzbekistan</p>
      </div>
    </footer>
  )
}
