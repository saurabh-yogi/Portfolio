'use client'

import { Brain, Search, GitBranch, PenTool, Code, Bug, Repeat, CheckCircle2, Cpu } from 'lucide-react'

const thinkingSteps = [
  {
    step: '01',
    title: 'Understand the Problem',
    icon: Search,
    color: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    desc: 'Clarify core requirements, data inputs, edge cases, and expected outputs before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Break It Down',
    icon: GitBranch,
    color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    desc: 'Decompose complex features into smaller, modular sub-problems, functions, or micro-components.',
  },
  {
    step: '03',
    title: 'Design the Solution',
    icon: PenTool,
    color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    desc: 'Select appropriate data structures, REST API routes, or MongoDB collection schemas for efficient execution.',
  },
  {
    step: '04',
    title: 'Write the Code',
    icon: Code,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    desc: 'Implement clean, readable, self-documenting JavaScript/TypeScript with consistent error handling.',
  },
  {
    step: '05',
    title: 'Test & Debug',
    icon: Bug,
    color: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    desc: 'Systematically test edge cases, Postman API calls, status codes, and console tracebacks to eliminate bugs.',
  },
  {
    step: '06',
    title: 'Improve & Refactor',
    icon: Repeat,
    color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    desc: 'Refactor redundant code, optimize query execution time, and ensure clean architecture principles.',
  },
]

export default function ProblemSolving() {
  return (
    <section id="thinking" className="py-20 bg-[#080C14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <Brain className="w-3.5 h-3.5" />
            <span>ENGINEERING MINDSET</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How I Think
          </h2>
          <blockquote className="text-lg sm:text-xl font-medium text-sky-300 italic max-w-2xl mx-auto">
            "I focus on understanding the problem before writing the solution."
          </blockquote>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed pt-2">
            Structured problem solving, algorithmic thinking, and Data Structures & Algorithms form the backbone of my coding approach.
          </p>
        </div>

        {/* Workflow Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {thinkingSteps.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.step}
                className="relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-4 glass-panel-hover flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl border ${s.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-black text-slate-700">
                      {s.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {s.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Structured Approach</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* DSA & Algorithmic Problem Solving Highlight */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border border-indigo-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 text-xs font-mono font-semibold">
              <Cpu className="w-3.5 h-3.5" />
              DSA & COMPONENT DESIGN
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Data Structures & Algorithmic Foundation
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Consistently practicing arrays, string manipulation, linked lists, recursion, trees, and searching/sorting logic to improve memory efficiency and time complexity in real backend tasks.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono text-xs text-slate-300">
              <span className="text-sky-400 font-bold block text-sm">O(1) / O(N)</span> Complexity Aware
            </div>
            <div className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-bold block text-sm">Clean</span> Refactoring
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
