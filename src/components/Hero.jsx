import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Download } from './icons'

const LOG_LINES = [
  { t: 'cmd', text: 'agent init --role="llm-engineer" --stack=rag,agents,mlops' },
  { t: 'out', text: '> loading tools: LangGraph, Qdrant, FastAPI, RAGAS, MLflow' },
  { t: 'out', text: '> connecting retriever  ................ ok' },
  { t: 'out', text: '> connecting supervisor ................ ok' },
  { t: 'out', text: '> grounding guard       ................ armed' },
  { t: 'ok', text: '✓ agent ready — based in Tashkent, UZ' },
]

function useTypedLog(lines, speed = 18, lineDelay = 260) {
  const [rendered, setRendered] = useState([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function run() {
      const acc = []
      for (const line of lines) {
        let current = ''
        acc.push({ ...line, text: '' })
        setRendered([...acc])
        for (const ch of line.text) {
          if (cancelled) return
          current += ch
          acc[acc.length - 1] = { ...line, text: current }
          setRendered([...acc])
          await new Promise((r) => setTimeout(r, speed))
        }
        await new Promise((r) => setTimeout(r, lineDelay))
      }
      if (!cancelled) setDone(true)
    }
    run()
    return () => {
      cancelled = true
    }
  }, [])

  return { rendered, done }
}

export default function Hero() {
  const { rendered, done } = useTypedLog(LOG_LINES)

  return (
    <section className="relative flex min-h-screen flex-col justify-center px-6 pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-1 font-mono text-xs text-cyan-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            available for LLM / AI engineering roles
          </p>

          <h1 className="font-mono text-4xl font-semibold leading-[1.15] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Ilyos O'ralov
          </h1>

          <h2 className="mt-3 bg-gradient-to-r from-cyan-300 via-cyan-400 to-violet-400 bg-clip-text text-xl font-medium text-transparent sm:text-2xl">
            LLM Engineer building agents that verify their own answers
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
            I design multi-agent RAG systems — supervisors that route, critics
            that fact-check, and guards that refuse what they shouldn't
            answer — then wire them into production-shaped backends with
            evaluation, tracing, and MLOps baked in from day one.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="rounded bg-cyan-400 px-5 py-2.5 font-mono text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.35)] transition-transform hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(34,211,238,0.5)]"
            >
              view_projects()
            </a>
            <a
              href="/Ilyos_Oralov_CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded border border-slate-700 px-5 py-2.5 font-mono text-sm text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
            >
              <Download size={15} /> resume.pdf
            </a>

            <div className="ml-1 flex items-center gap-3 text-slate-500">
              <a href="https://github.com/ilyosorolov23-blip" target="_blank" rel="noreferrer" className="transition-colors hover:text-cyan-400" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/ilyos-orolov-5428353ba" target="_blank" rel="noreferrer" className="transition-colors hover:text-cyan-400" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="mailto:ilyosorolov23@gmail.com" className="transition-colors hover:text-cyan-400" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
              <span className="ml-3 font-mono text-xs text-slate-500">agent_session.py — zsh</span>
            </div>
            <div className="min-h-[280px] px-5 py-5 font-mono text-[13px] leading-6">
              {rendered.map((line, i) => (
                <div key={i} className={
                  line.t === 'cmd' ? 'text-slate-200' :
                  line.t === 'ok' ? 'text-emerald-400' : 'text-slate-500'
                }>
                  {line.t === 'cmd' && <span className="text-cyan-400">$ </span>}
                  {line.text}
                </div>
              ))}
              <span className={`inline-block h-4 w-2 bg-cyan-400 ${done ? 'animate-blink' : 'opacity-100'}`} />
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-xl border border-cyan-400/20" />
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600 transition-colors hover:text-cyan-400"
        aria-label="Scroll to about"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </motion.button>
    </section>
  )
}
