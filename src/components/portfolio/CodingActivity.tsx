'use client'

import { Github, Code2, Terminal, ExternalLink, Activity, CheckCircle } from 'lucide-react'

export default function CodingActivity() {
  return (
    <section id="coding-activity" className="py-20 bg-[#080C14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <Activity className="w-3.5 h-3.5" />
            <span>DEVELOPMENT ACTIVITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Coding Profiles & Activity
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Continuous practice, version control commits, and problem-solving activity.
          </p>
        </div>

        {/* GitHub & Coding Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* GitHub Profile Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-6 glass-panel-hover">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-white">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">GitHub Profile</h3>
                  <p className="text-xs font-mono text-slate-400">@SaurabhYogi-dev</p>
                </div>
              </div>

              <a
                href="https://github.com/SaurabhYogi-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold hover:bg-sky-500/20 transition-colors"
              >
                <span>Visit Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Open-source repositories, fleet management system source code, Express backend controllers, and client dashboards.
            </p>

            {/* Simulated Contribution Matrix Bar */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Recent Commit Activity</span>
                <span className="text-emerald-400 font-semibold">Active Contributions</span>
              </div>

              {/* Grid of contribution squares */}
              <div className="grid grid-cols-12 gap-1.5 py-1">
                {Array.from({ length: 36 }).map((_, i) => {
                  const intensity = (i * 7) % 5
                  const colors = [
                    'bg-slate-900',
                    'bg-emerald-900/60',
                    'bg-emerald-700/80',
                    'bg-emerald-500',
                    'bg-emerald-400',
                  ]
                  return (
                    <div
                      key={i}
                      className={`h-3.5 rounded-sm ${colors[intensity]} border border-slate-800`}
                    ></div>
                  )
                })}
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
                <span>Less</span>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-sm bg-slate-900"></span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-900/60"></span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-700"></span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400"></span>
                </div>
                <span>More</span>
              </div>
            </div>
          </div>


          {/* Coding Platforms & DSA Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-6 glass-panel-hover">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-sky-400">
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Problem Solving Profiles</h3>
                <p className="text-xs font-mono text-slate-400">LeetCode / GeeksforGeeks / HackerRank</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Consistently practicing data structures, arrays, string algorithms, and logical problem solving across developer platforms.
            </p>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  <span className="text-slate-200">DSA Core Practice</span>
                </div>
                <span className="text-slate-400">Arrays, Strings, Recursion</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                  <span className="text-slate-200">Backend Problem Solving</span>
                </div>
                <span className="text-slate-400">API logic & Validation</span>
              </div>
            </div>

            <div className="pt-2 text-center">
              <span className="text-[11px] font-mono text-slate-400">
                Coding profile links easily configured upon request
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
