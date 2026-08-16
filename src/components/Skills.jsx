import { motion } from 'framer-motion'

const GROUPS = [
  {
    title: 'LLM & GenAI',
    span: 'sm:col-span-2',
    items: ['LangChain', 'LangGraph', 'MCP', 'Ollama', 'DeepEval', 'Ragas', 'HF Evaluate', 'AI Agents', 'Fine-tuning (LoRA/QLoRA)'],
  },
  {
    title: 'RAG Methods',
    span: '',
    items: ['Naive RAG', 'Advanced RAG', 'Graph RAG', 'Hybrid RAG', 'Agentic RAG'],
  },
  {
    title: 'Core ML',
    span: '',
    items: ['Python', 'SQL', 'scikit-learn', 'TensorFlow', 'PyTorch', 'Supervised / Unsupervised'],
  },
  {
    title: 'Data & MLOps',
    span: '',
    items: ['Docker', 'MLflow', 'GitHub Actions', 'Model Observability', 'Pandas / NumPy', 'Power BI / Tableau'],
  },
  {
    title: 'Backend & APIs',
    span: '',
    items: ['FastAPI', 'OpenAI API', 'Telegram Bot API', 'Qdrant', 'n8n'],
  },
  {
    title: 'Cloud & Tooling',
    span: 'sm:col-span-2',
    items: ['AWS (Bedrock, SageMaker, S3)', 'GCP', 'Azure', 'Vercel', 'Claude Code (CLI)', 'Anthropic SDK', 'Langfuse'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-sm text-cyan-400">02. skills</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
          The stack behind the agents
        </h2>
      </motion.div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {GROUPS.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className={`rounded-xl border border-slate-800 bg-gradient-to-b from-slate-900/60 to-slate-900/20 p-6 transition-colors hover:border-violet-400/40 ${g.span}`}
          >
            <h3 className="font-mono text-sm font-semibold uppercase tracking-wide text-slate-300">
              {g.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-700 bg-slate-950/60 px-2.5 py-1 font-mono text-xs text-slate-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
