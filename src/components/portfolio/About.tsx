'use client'

import { User, Code2, Server, Cpu, Database, Compass, CheckCircle2, ArrowRight } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#080C14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <User className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering with focus on{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
              backend logic & execution
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Passionate BCA student committed to understanding software engineering from first principles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Biography Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-4">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-400" />
                My Developer Mindset
              </h3>
              <p>
                I am a <strong className="text-slate-100 font-semibold">BCA (Bachelor of Computer Applications) student</strong> with a deep enthusiasm for backend development, database architecture, and building production-ready web applications.
              </p>
              <p>
                Rather than treating software development as just writing code snippets, I focus on <strong className="text-slate-100 font-semibold">how applications function internally</strong>—from how HTTP requests travel through Express middleware to how data schemas are indexed and structured in MongoDB.
              </p>
              <p>
                My goal is to construct clean, scalable, maintainable APIs and web systems that solve real-world operational problems efficiently.
              </p>
            </div>

            {/* Core Values / Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-1.5 hover:border-sky-500/30 transition-colors">
                <div className="text-sky-400 font-bold text-sm flex items-center gap-2">
                  <Server className="w-4 h-4" />
                  Backend Systems & APIs
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Designing structured REST endpoints, clean controllers, and robust error-handling middleware.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-1.5 hover:border-indigo-500/30 transition-colors">
                <div className="text-indigo-400 font-bold text-sm flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Data Modeling
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Crafting MongoDB schemas with proper indexing, relationships, and efficient query pipelines.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-1.5 hover:border-emerald-500/30 transition-colors">
                <div className="text-emerald-400 font-bold text-sm flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  Full-Stack Integration
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Connecting React frontend state smoothly with asynchronous Node.js backend services.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-1.5 hover:border-purple-500/30 transition-colors">
                <div className="text-purple-400 font-bold text-sm flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  Problem Solving & DSA
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Applying algorithmic thinking, data structures, and systematic debugging to complex edge cases.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Developer Info Card */}
          <div className="lg:col-span-5">
            <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-sky-500/30 shadow-2xl space-y-6 overflow-hidden glass-panel">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500"></div>

              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="font-mono text-xs font-bold text-sky-400 tracking-wider uppercase">
                  DEVELOPER CARD
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono text-[10px]">
                  VERIFIED PROFILE
                </span>
              </div>

              {/* Card Specifications */}
              <div className="space-y-5 font-mono text-xs">
                
                {/* Field 1 */}
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                  <p className="text-slate-500 uppercase tracking-wider text-[10px]">Currently Focused On</p>
                  <p className="text-slate-100 font-semibold text-sm font-sans text-sky-300">
                    Backend Development & System Architecture
                  </p>
                </div>

                {/* Field 2 */}
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                  <p className="text-slate-500 uppercase tracking-wider text-[10px]">Core Stack</p>
                  <p className="text-slate-100 font-semibold text-sm font-sans text-emerald-400">
                    Node.js + Express.js + MongoDB
                  </p>
                </div>

                {/* Field 3 */}
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                  <p className="text-slate-500 uppercase tracking-wider text-[10px]">Frontend Stack</p>
                  <p className="text-slate-100 font-semibold text-sm font-sans text-purple-300">
                    React.js + JavaScript + Tailwind CSS
                  </p>
                </div>

                {/* Field 4: Approach */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-sky-500/10 to-indigo-500/10 border border-sky-500/30 space-y-2">
                  <p className="text-sky-400 uppercase tracking-wider text-[10px] font-bold">Engineering Approach</p>
                  <div className="flex items-center justify-between text-xs font-bold text-white pt-1">
                    <span className="px-2 py-1 bg-slate-900 rounded border border-slate-700">Build</span>
                    <span className="text-sky-400">→</span>
                    <span className="px-2 py-1 bg-slate-900 rounded border border-slate-700">Debug</span>
                    <span className="text-sky-400">→</span>
                    <span className="px-2 py-1 bg-slate-900 rounded border border-slate-700">Improve</span>
                    <span className="text-sky-400">→</span>
                    <span className="px-2 py-1 bg-slate-900 rounded border border-slate-700">Learn</span>
                  </div>
                </div>

              </div>

              {/* Status Note */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Location: India</span>
                <span className="text-emerald-400 font-semibold">● Ready to Contribute</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
