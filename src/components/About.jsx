import { motion } from 'framer-motion'
import { GitBranch, ShieldCheck, Gauge } from './icons'

const PILLARS = [
  {
    icon: GitBranch,
    title: 'Agentic architecture',
    body: 'Supervisor-routed graphs (LangGraph) that split work across retriever, web, SQL, and code agents instead of one monolithic prompt.',
  },
  {
    icon: ShieldCheck,
    title: 'Answers that are checked',
    body: 'Critic and grounding-guard steps compare drafts against retrieved evidence before anything reaches a user — unsupported claims get sent back for regeneration.',
  },
  {
    icon: Gauge,
    title: 'Shipped, not just prototyped',
    body: 'RAGAS + LLM-judge eval harnesses, MLflow tracking, CI quality gates, and Docker deploys — the parts that turn a notebook into a system.',
  },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-sm text-cyan-400">01. about</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
          Grounded generative AI, not demos
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">
          I'm an LLM and AI engineer based in Tashkent, Uzbekistan, focused on
          production-ready systems built on RAG, model evaluation pipelines,
          and multi-agent architectures. My work centers on generative AI for
          financial analysis, document retrieval, and interactive AI
          interfaces — scalable backends that integrate local (Ollama) and
          cloud models, with automation layered on through n8n.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {PILLARS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition-colors hover:border-cyan-400/40"
          >
            <p.icon className="mb-4 text-cyan-400 transition-transform group-hover:scale-110" size={24} />
            <h3 className="font-mono text-base font-medium text-slate-100">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{p.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
