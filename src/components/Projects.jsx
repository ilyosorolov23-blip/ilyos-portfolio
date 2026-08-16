import { motion } from 'framer-motion'
import { Github, ArrowUpRight } from './icons'

const PROJECTS = [
  {
    title: 'Multi-Agent AI Analyst',
    tag: 'flagship',
    summary:
      'A LangGraph system with a supervisor that routes questions to specialized agents (document retrieval, web search, SQL, code) and a critic that checks the draft answer against evidence before it reaches the user.',
    metrics: ['4 specialized agents', 'RAGAS-scored', 'Qdrant long-term memory'],
    bullets: [
      'Text-to-SQL agent with a read-only guard: anything but SELECT is rejected by regex before it touches the database.',
      'Code agent executes generated Python in a sandboxed subprocess — restricted builtins, no network/filesystem access, hard timeout.',
      'Critic re-checks drafts against documents, SQL results, and code output; unsupported claims trigger regeneration.',
      'Evaluation harness on RAGAS (faithfulness, answer relevancy, context precision) plus an LLM-judge comparing with/without the critic, traced via Langfuse.',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'Qdrant', 'Langfuse', 'Next.js'],
  },
  {
    title: 'Adaptive Multimodal Agentic RAG',
    tag: 'flagship',
    summary:
      'A document assistant that grades its own retrieved chunks, falls back to web search when the documents fall short, and self-checks its answer for hallucinations before responding.',
    metrics: ['retrieve → grade → generate → self-check', 'Pydantic-graded relevance', 'GPT-4o-mini vision ingest'],
    bullets: [
      'LLM graders with structured (yes/no) pydantic output for document relevance, hallucination checks, and answer usefulness.',
      'Conditional routing: if no chunk survives filtering, the graph automatically falls back to Tavily web search and merges results.',
      'Bounded self-correction loop — ungrounded answers are regenerated, with a retry cap so the graph always terminates.',
      'Multimodal ingestion: images/diagrams embedded in PDFs are captioned by a vision model and indexed as text.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'Qdrant', 'FastAPI'],
  },
  {
    title: 'The Loan Vault — RAG Loan Assistant',
    tag: 'RAG · guardrails',
    summary:
      'A scoped RAG agent that answers questions about five real bank loan contracts — and visibly refuses everything else. Four-step pipeline: guard → retrieve → answer → verify.',
    metrics: ['5 real bank documents', '2 independent guards', 'page-cited answers'],
    bullets: [
      'Scope guard rejects anything that isn\u2019t a factual question about the loaded product\u2019s own terms.',
      'Grounding guard re-checks the draft against retrieved clauses and blocks answers that aren\u2019t actually supported.',
      'Custom FastAPI + HTML/JS chat UI animates all four pipeline steps live and stamps each answer verified or blocked.',
      'Click-through citations expand the exact contract excerpt an answer was drawn from.',
    ],
    stack: ['FastAPI', 'Qdrant', 'Python', 'JS'],
  },
  {
    title: 'Loan Terms QLoRA Fine-Tune',
    tag: 'fine-tuning',
    summary:
      'QLoRA fine-tune of Qwen2.5-1.5B-Instruct on a hand-built 51-example dataset grounded in real loan clauses, with before/after evaluation on held-out questions.',
    metrics: ['43 train / 8 eval pairs', '4-bit QLoRA on T4', 'before vs. after eval'],
    bullets: [
      'Dataset pairs each question with a citation back to its source clause (e.g. cimb_personal_loan.pdf, p.5), plus off-topic and "not stated" refusal examples.',
      'Runs the same eval questions before and after fine-tuning to isolate what QLoRA actually changed.',
      'peft + trl training loop, fully reproducible on a free Colab T4 GPU.',
    ],
    stack: ['PyTorch', 'peft', 'trl', 'QLoRA', 'Colab'],
  },
  {
    title: 'Telecom Churn — MLOps Pipeline',
    tag: 'MLOps',
    summary:
      'A churn classifier served as a real, testable, self-updating system — not a notebook. Same preprocessing pipeline runs in training and serving to eliminate train/serve skew.',
    metrics: ['ROC-AUC 0.8416', 'CI gate at 0.78 AUC', 'weekly auto-retrain'],
    bullets: [
      'Logistic regression beats random forest on this data (0.8416 vs 0.823 ROC-AUC); class_weight="balanced" handles the 26% churn rate.',
      'MLflow logs every run so the best model is provable, not "trust me."',
      'pytest quality gate fails CI if ROC-AUC drops below 0.78; a scheduled GitHub Action retrains weekly.',
      'Streamlit dashboard with a live Plotly risk gauge talks to the FastAPI service over HTTP — no duplicated logic.',
    ],
    stack: ['scikit-learn', 'MLflow', 'FastAPI', 'Streamlit', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Laptop Price Prediction',
    tag: 'ML pipeline',
    summary:
      'Price regression on 1,302 scraped laptop listings, structured to avoid the leakage bugs common in intro-level notebooks.',
    metrics: ['R² = 0.851 (CV)', 'XGBoost winner', '325-row held-out test'],
    bullets: [
      'All encoding/scaling lives inside an sklearn Pipeline + ColumnTransformer, fit only on training folds — even during CV and hyperparameter search.',
      'Four model families compared with 5-fold CV before tuning the winner with RandomizedSearchCV.',
      'Reported metrics come from a held-out file the model never saw; reusable feature-parsing functions back training, evaluation, and single-record inference.',
    ],
    stack: ['scikit-learn', 'XGBoost', 'Pandas'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-sm text-cyan-400">03. projects</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
          Systems, not scripts
        </h2>
        <p className="mt-4 max-w-2xl text-slate-400">
          A selection of agentic RAG systems, an MLOps pipeline, and applied
          ML work — each built with the failure mode in mind, not just the
          happy path.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
            className={`group flex flex-col rounded-xl border p-6 transition-all hover:-translate-y-1 ${
              p.tag === 'flagship'
                ? 'border-cyan-400/30 bg-gradient-to-b from-cyan-400/[0.06] to-slate-900/40 hover:border-cyan-400/60 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]'
                : 'border-slate-800 bg-slate-900/40 hover:border-violet-400/40'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-slate-50">{p.title}</h3>
              <a
                href="https://github.com/ilyosorolov23-blip"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-full border border-slate-700 p-2 text-slate-400 transition-colors hover:border-cyan-400 hover:text-cyan-400"
                aria-label={`${p.title} on GitHub`}
              >
                <Github size={16} />
              </a>
            </div>

            <span className="mt-1 w-fit font-mono text-[11px] uppercase tracking-wide text-cyan-400/80">
              {p.tag}
            </span>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.summary}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.metrics.map((m) => (
                <span key={m} className="rounded-full border border-emerald-400/30 bg-emerald-400/5 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  {m}
                </span>
              ))}
            </div>

            <ul className="mt-4 space-y-1.5 text-sm text-slate-500">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <ArrowUpRight size={14} className="mt-1 shrink-0 text-slate-600" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800 pt-4">
              {p.stack.map((s) => (
                <span key={s} className="rounded border border-slate-800 bg-slate-950/60 px-2 py-0.5 font-mono text-[11px] text-slate-500">
                  {s}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
