'use client'

import { BookOpen, Cpu, ShieldCheck, Database, Network, HardDrive, Code2 } from 'lucide-react'

const csTopics = [
  {
    title: 'Data Structures & Algorithms',
    abbr: 'DSA',
    icon: Cpu,
    color: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    desc: 'Arrays, Objects, Stacks, Queues, Searching, Sorting, and Algorithm Complexity.',
  },
  {
    title: 'Object-Oriented Programming',
    abbr: 'OOP',
    icon: Code2,
    color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    desc: 'Encapsulation, Abstraction, Inheritance, Polymorphism, and Modular Class Architecture.',
  },
  {
    title: 'Database Management Systems',
    abbr: 'DBMS',
    icon: Database,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    desc: 'Relational & Document Databases, SQL/NoSQL, Indexing, Transactions, and Data Modeling.',
  },
  {
    title: 'Operating Systems',
    abbr: 'OS',
    icon: HardDrive,
    color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    desc: 'Processes, Threads, Memory Management, File Systems, and System Execution.',
  },
  {
    title: 'Computer Networks',
    abbr: 'CN',
    icon: Network,
    color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    desc: 'TCP/IP, HTTP/HTTPS Protocols, DNS, REST Conventions, Client-Server Architecture.',
  },
  {
    title: 'Web & Software Engineering',
    abbr: 'SWE',
    icon: ShieldCheck,
    color: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    desc: 'SDLC, Version Control Git, API Design Patterns, Debugging, and Testing Fundamentals.',
  },
]

export default function CSFundamentals() {
  return (
    <section id="cs-fundamentals" className="py-20 bg-[#0B0F17] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <BookOpen className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Computer Science Fundamentals
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Essential theoretical computer science knowledge built during BCA studies and self-directed engineering.
          </p>
        </div>

        {/* Compact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {csTopics.map((topic) => {
            const Icon = topic.icon
            return (
              <div
                key={topic.title}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-3 glass-panel-hover"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl border ${topic.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400 px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800">
                    {topic.abbr}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white tracking-tight">
                  {topic.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {topic.desc}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
