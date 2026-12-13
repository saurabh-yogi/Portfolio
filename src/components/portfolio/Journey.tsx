'use client'

import { Milestone, GraduationCap, Code, Globe, Server, Database, Layers, Briefcase, CheckCircle2 } from 'lucide-react'

const journeySteps = [
  {
    phase: 'Phase 01',
    title: 'BCA (Bachelor of Computer Applications)',
    sub: 'Academic Foundation',
    icon: GraduationCap,
    color: 'border-sky-500/40 text-sky-400 bg-sky-500/10',
    desc: 'Pursuing BCA degree, establishing strong core understanding of programming fundamentals, DBMS, and Computer Science concepts.',
  },
  {
    phase: 'Phase 02',
    title: 'Learning Web Development',
    sub: 'Frontend Basics',
    icon: Code,
    color: 'border-indigo-500/40 text-indigo-400 bg-indigo-500/10',
    desc: 'Mastered HTML5, CSS3, layout structures, modern styling with Tailwind CSS, and responsive design patterns.',
  },
  {
    phase: 'Phase 03',
    title: 'JavaScript & React.js',
    sub: 'Client-Side Logic',
    icon: Globe,
    color: 'border-purple-500/40 text-purple-400 bg-purple-500/10',
    desc: 'Deep dived into ES6+ JavaScript, asynchronous operations, state management, component architecture, and React hooks.',
  },
  {
    phase: 'Phase 04',
    title: 'Node.js & Backend Architecture',
    sub: 'Server-Side Engineering',
    icon: Server,
    color: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
    desc: 'Learned Node.js runtime mechanics, Express routing, middleware chaining, REST API standards, and error-handling controllers.',
  },
  {
    phase: 'Phase 05',
    title: 'MongoDB & REST APIs',
    sub: 'Database & Data Persistence',
    icon: Database,
    color: 'border-teal-500/40 text-teal-400 bg-teal-500/10',
    desc: 'Mastered document database design with MongoDB, Mongoose ODM schemas, CRUD operations, indexing, and authentication.',
  },
  {
    phase: 'Phase 06',
    title: 'Building Real-World Projects',
    sub: 'Full-Stack Integration',
    icon: Layers,
    color: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
    desc: 'Developed complete platforms like Fleet Management System and Employee Commission Dashboard to connect backends with frontends.',
  },
  {
    phase: 'Phase 07',
    title: 'Preparing for Software Roles',
    sub: 'Current Objective',
    icon: Briefcase,
    color: 'border-rose-500/40 text-rose-400 bg-rose-500/10',
    desc: 'Sharpening DSA problem solving, refactoring code quality, and actively seeking Full-Stack / Backend Developer software roles.',
  },
]

export default function Journey() {
  return (
    <section id="journey" className="py-20 bg-[#0B0F17] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <Milestone className="w-3.5 h-3.5" />
            <span>PROGRESS & MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Developer Journey
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            An honest, authentic progression of learning, skill-building, and hands-on software development.
          </p>
        </div>

        {/* Timeline Sequence */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Vertical Connector Line */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-sky-500 via-indigo-500 to-emerald-500"></div>

          <div className="space-y-8 relative">
            {journeySteps.map((step, idx) => {
              const Icon = step.icon
              const isEven = idx % 2 === 0
              return (
                <div
                  key={step.phase}
                  className={`flex flex-col md:flex-row items-center gap-6 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Box */}
                  <div className="w-full md:w-1/2">
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-2 glass-panel-hover">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                          {step.phase}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{step.sub}</span>
                      </div>

                      <h3 className="text-lg font-bold text-white tracking-tight">
                        {step.title}
                      </h3>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Icon Circle Node */}
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-950 border-2 border-slate-700 shadow-xl shrink-0">
                    <Icon className="w-5 h-5 text-sky-400" />
                  </div>

                  {/* Spacer for MD screens */}
                  <div className="hidden md:block w-1/2"></div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
