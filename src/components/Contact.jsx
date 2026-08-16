import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Send, Check } from './icons'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || 'website'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:ilyosorolov23@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-sm text-cyan-400">05. contact</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
          Let's build something that checks itself
        </h2>
        <p className="mt-4 max-w-xl text-slate-400">
          Open to LLM/AI engineering roles and collaborations. The fastest
          way to reach me is email — the form below just opens a draft.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <a
            href="mailto:ilyosorolov23@gmail.com"
            className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition-colors hover:border-cyan-400/40"
          >
            <span className="rounded-lg bg-cyan-400/10 p-2.5 text-cyan-400"><Mail size={18} /></span>
            <div>
              <p className="text-sm text-slate-500">Email</p>
              <p className="font-mono text-sm text-slate-200">ilyosorolov23@gmail.com</p>
            </div>
          </a>
          <a
            href="https://github.com/ilyosorolov23-blip"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition-colors hover:border-cyan-400/40"
          >
            <span className="rounded-lg bg-cyan-400/10 p-2.5 text-cyan-400"><Github size={18} /></span>
            <div>
              <p className="text-sm text-slate-500">GitHub</p>
              <p className="font-mono text-sm text-slate-200">github.com/ilyosorolov23-blip</p>
            </div>
          </a>
          <a
            href="https://linkedin.com/in/ilyos-orolov-5428353ba"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition-colors hover:border-cyan-400/40"
          >
            <span className="rounded-lg bg-cyan-400/10 p-2.5 text-cyan-400"><Linkedin size={18} /></span>
            <div>
              <p className="text-sm text-slate-500">LinkedIn</p>
              <p className="font-mono text-sm text-slate-200">ilyos-orolov-5428353ba</p>
            </div>
          </a>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-6"
        >
          <div>
            <label className="mb-1.5 block font-mono text-xs text-slate-500">name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-md border border-slate-700 bg-slate-950/60 px-3.5 py-2.5 text-sm text-slate-200 outline-none transition-colors focus:border-cyan-400"
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs text-slate-500">email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-md border border-slate-700 bg-slate-950/60 px-3.5 py-2.5 text-sm text-slate-200 outline-none transition-colors focus:border-cyan-400"
              placeholder="jane@company.com"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs text-slate-500">message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full resize-none rounded-md border border-slate-700 bg-slate-950/60 px-3.5 py-2.5 text-sm text-slate-200 outline-none transition-colors focus:border-cyan-400"
              placeholder="Let's talk about..."
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-cyan-400 py-2.5 font-mono text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02]"
          >
            {sent ? <><Check size={16} /> opening mail client…</> : <><Send size={16} /> send_message()</>}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
