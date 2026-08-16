import { motion } from 'framer-motion'
import { MapPin } from './icons'

const ACHIEVEMENTS = [
  'Prepared data for RAG pipelines, improving search retrieval quality and embedding accuracy.',
  'Built LLM evaluation frameworks using an "LLM-as-a-judge" (model-evaluates-model) approach.',
  'Built and deployed LLM-backed applications using both local (Ollama) and cloud models.',
  'Automated backend workflows and processes on the n8n platform.',
  'Contributed to the architectural design of scalable AI systems.',
]

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-sm text-cyan-400">04. experience</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
          Where it's been applied
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative mt-12 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40 p-8"
      >
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-violet-400" />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-50">LLM Engineer (Intern)</h3>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-sm text-slate-500">
              <MapPin size={14} /> Tashkent, Uzbekistan
            </p>
          </div>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-1 font-mono text-xs text-cyan-300">
            RAG · Evaluation · Automation
          </span>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {ACHIEVEMENTS.map((a) => (
            <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              {a}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
