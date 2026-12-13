'use client'

import { Terminal, Shield, Eye, Wrench, RefreshCw, Check, Sparkles } from 'lucide-react'

const principles = [
  {
    title: 'Write Maintainable Code',
    desc: 'Code is read far more often than it is written. Clean structure, sensible naming, and separation of concerns come first.',
    icon: Terminal,
  },
  {
    title: 'Understand Before Implementing',
    desc: 'Never copy-paste code without understanding how it executes line-by-line under the hood.',
    icon: Eye,
  },
  {
    title: 'Build Real-World Projects',
    desc: 'Theoretical tutorials are only starting points. True mastery comes from building actual full-stack applications.',
    icon: Shield,
  },
  {
    title: 'Debug Systematically',
    desc: 'Inspect stack tracebacks, use Postman API logs, isolate variables, and fix root causes rather than patching symptoms.',
    icon: Wrench,
  },
  {
    title: 'Focus on Practical Solutions',
    desc: 'Prioritize simplicity, clarity, and reliability over overly complex over-engineering.',
    icon: Check,
  },
  {
    title: 'Continuous Learning',
    desc: 'Technology evolves rapidly. Consistently stay curious, read documentation, and refine backend capabilities.',
    icon: RefreshCw,
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-20 bg-[#080C14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CORE BELIEFS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Development Philosophy
          </h2>
          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900 border border-sky-500/30 text-sky-400 font-mono text-sm font-bold tracking-wider">
            Build. Break. Debug. Improve.
          </div>
        </div>

        {/* Principles Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md space-y-3 glass-panel-hover"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-sky-400 w-fit">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
