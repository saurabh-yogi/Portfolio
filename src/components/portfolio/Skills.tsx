'use client'

import { useState } from 'react'
import { Layout, Server, Database, Cpu, Wrench, CheckCircle2, Sparkles } from 'lucide-react'

interface SkillCategory {
  id: string
  title: string
  subtitle: string
  icon: any
  accentColor: string
  borderColor: string
  badgeBg: string
  badgeText: string
  description: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Core Focus & Server Systems',
    icon: Server,
    accentColor: 'from-sky-500 to-indigo-500',
    borderColor: 'hover:border-sky-500/50',
    badgeBg: 'bg-sky-500/10 border-sky-500/30',
    badgeText: 'text-sky-300',
    description: 'Constructing robust server-side applications, scalable API architecture, secure authentication, and middleware logic.',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Authentication & Authorization',
      'CRUD Operations',
      'Server-side Development',
      'API Integration',
      'Error Handling Middleware',
    ],
  },
  {
    id: 'database',
    title: 'Database Architecture',
    subtitle: 'Data Modeling & Persistence',
    icon: Database,
    accentColor: 'from-emerald-500 to-teal-500',
    borderColor: 'hover:border-emerald-500/50',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/30',
    badgeText: 'text-emerald-300',
    description: 'Designing clean document schemas, data validation, query optimization, and structured database management.',
    skills: [
      'MongoDB',
      'Database Design',
      'Data Modeling',
      'CRUD Operations',
      'Schema Indexing',
      'Aggregation Pipelines',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'User Interfaces & Client Integration',
    icon: Layout,
    accentColor: 'from-purple-500 to-pink-500',
    borderColor: 'hover:border-purple-500/50',
    badgeBg: 'bg-purple-500/10 border-purple-500/30',
    badgeText: 'text-purple-300',
    description: 'Building modern, responsive, component-driven user interfaces that seamlessly communicate with backend APIs.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'Tailwind CSS',
      'Responsive Web Design',
      'API Integration',
      'State Management',
    ],
  },
  {
    id: 'cs',
    title: 'Computer Science',
    subtitle: 'Core Engineering Foundations',
    icon: Cpu,
    accentColor: 'from-amber-500 to-orange-500',
    borderColor: 'hover:border-amber-500/50',
    badgeBg: 'bg-amber-500/10 border-amber-500/30',
    badgeText: 'text-amber-300',
    description: 'Applying theoretical CS principles, data structures, object-oriented concepts, and operating systems knowledge to code.',
    skills: [
      'Data Structures & Algorithms',
      'Problem Solving',
      'Object-Oriented Programming (OOP)',
      'DBMS Concepts',
      'Computer Networks',
      'Operating Systems',
      'Computer Science Fundamentals',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Development Workflow',
    subtitle: 'Version Control & Utilities',
    icon: Wrench,
    accentColor: 'from-blue-500 to-cyan-500',
    borderColor: 'hover:border-blue-500/50',
    badgeBg: 'bg-blue-500/10 border-blue-500/30',
    badgeText: 'text-blue-300',
    description: 'Leveraging modern industry standard developer tooling for testing APIs, tracking changes, and building projects efficiently.',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman API Platform',
      'npm Package Manager',
      'Vite',
      'Systematic Debugging',
      'Deployment',
    ],
  },
]

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const filteredCategories = activeFilter === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeFilter)

  return (
    <section id="skills" className="py-20 bg-[#0B0F17] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Technical Toolkit
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Organized strictly by domain expertise. Relevant, practical technologies with zero filler.
          </p>
        </div>

        {/* Domain Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            All Skill Areas
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeFilter === cat.id
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const Icon = cat.icon
            return (
              <div
                key={cat.id}
                className={`group relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-md transition-all duration-300 ${cat.borderColor} glass-panel-hover flex flex-col justify-between`}
              >
                <div>
                  {/* Top Bar with Icon & Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${cat.accentColor} text-white shadow-lg shadow-black/40 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400">{cat.subtitle}</p>
                    </div>
                  </div>

                  {/* Category Description */}
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {cat.description}
                  </p>
                </div>

                {/* Technology Badges List */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${cat.badgeBg} ${cat.badgeText} transition-all duration-200 hover:scale-105`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70"></span>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
