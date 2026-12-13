'use client'

import { useState } from 'react'
import { FolderGit2, ExternalLink, Github, ArrowRight, ShieldCheck, Layers, Cpu, Sparkles, Clock } from 'lucide-react'
import ProjectModal, { ProjectData } from './ProjectModal'

const projectsData: ProjectData[] = [
  {
    id: 'fleet-management',
    name: 'Fleet Management System',
    tagline: 'Primary Full-Stack Architecture Project',
    isPrimary: true,
    description: 'A full-stack fleet management platform designed to manage vehicles, users, operational data and fleet-related workflows through a centralized web application.',
    problemSolved: 'Centralizes fragmented vehicle tracking, user operational roles, and maintenance scheduling into a real-time responsive dashboard backed by secure Express APIs and MongoDB.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    keyFeatures: [
      'Authentication & JWT Access Tokens',
      'Centralized Fleet Operational Dashboard',
      'Vehicle Status & Telemetry Management',
      'Role-based User Management System',
      'REST API Integration with Express Router',
      'MongoDB Document Data Modeling',
      'Error Handling & Validation Middleware',
      'Fully Responsive Modern Interface',
    ],
    githubUrl: 'https://github.com/SaurabhYogi-dev',
    liveDemoUrl: '#fleet-demo',
  },
  {
    id: 'employee-commission',
    name: 'Employee Commission Dashboard',
    tagline: 'Interactive Financial Analytics & Tracking Interface',
    isPrimary: false,
    description: 'A specialized dashboard application designed to track employee metrics, manage commission payouts, and handle operational user status in real-time.',
    problemSolved: 'Replaces manual calculation spreadsheets with an automated client-side data management tool with search filters and statistics.',
    techStack: ['React.js', 'Tailwind CSS', 'JavaScript'],
    keyFeatures: [
      'Employee Authentication & Login System',
      'User Profile & Record Management',
      'Commission Calculation & Tracking',
      'Fast Instant Search & Multi-criteria Filter',
      'Status Management & Progress Indicators',
      'Interactive Analytics & Statistics Widgets',
      'Responsive Web UI Layout',
      'Local Storage State Persistence',
    ],
    githubUrl: 'https://github.com/SaurabhYogi-dev',
    liveDemoUrl: '#commission-demo',
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null)

  return (
    <section id="projects" className="py-20 bg-[#080C14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Real Applications & Software Systems
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Practical software projects built to solve operational problems, manage workflows, and structure data cleanly.
          </p>
        </div>

        {/* Projects Cards Container */}
        <div className="space-y-10">

          {/* PROJECT 1 — Primary Featured Project: Fleet Management System */}
          <div className="relative rounded-3xl bg-slate-900/80 border border-sky-500/40 p-6 sm:p-10 shadow-2xl glass-panel hover:border-sky-500/60 transition-all duration-300">
            {/* Primary Tag */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>PRIMARY PROJECT — FULL-STACK</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Node.js + Express + MongoDB + React
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Info Column */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {projectsData[0].name}
                  </h3>
                  <p className="text-sm font-mono text-sky-400 mt-1">
                    {projectsData[0].tagline}
                  </p>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {projectsData[0].description}
                </p>

                {/* Key Highlights Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center font-mono text-xs text-slate-300">
                    <span className="text-sky-400 font-bold block text-sm">JWT</span> Auth
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center font-mono text-xs text-slate-300">
                    <span className="text-emerald-400 font-bold block text-sm">Express</span> REST
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center font-mono text-xs text-slate-300">
                    <span className="text-purple-400 font-bold block text-sm">Mongo</span> Schema
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center font-mono text-xs text-slate-300">
                    <span className="text-indigo-400 font-bold block text-sm">React</span> State
                  </div>
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {projectsData[0].techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-mono font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <button
                    onClick={() => setSelectedProject(projectsData[0])}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:opacity-95 text-white text-xs font-semibold shadow-lg shadow-sky-500/20 transition-all active:scale-95"
                  >
                    <span>View System Specs & Features</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={projectsData[0].githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Code</span>
                  </a>
                </div>
              </div>

              {/* Visual Preview / Code Card Column */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 font-mono text-xs space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-slate-400 text-[11px] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-sky-400" />
                      fleet_system_schema.json
                    </span>
                    <span className="text-emerald-400 text-[10px] font-bold">200 OK</span>
                  </div>

                  <div className="space-y-1.5 text-slate-300 leading-relaxed text-[11px]">
                    <p className="text-purple-400">&#123;</p>
                    <p className="pl-4">
                      <span className="text-sky-300">"system"</span>: <span className="text-emerald-300">"Fleet Management API"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-sky-300">"endpoints"</span>: [
                    </p>
                    <p className="pl-8 text-amber-300">"POST /api/v1/auth/login"</p>
                    <p className="pl-8 text-amber-300">"GET /api/v1/vehicles"</p>
                    <p className="pl-8 text-amber-300">"PATCH /api/v1/vehicles/:id/status"</p>
                    <p className="pl-4">],</p>
                    <p className="pl-4">
                      <span className="text-sky-300">"database"</span>: &#123;
                    </p>
                    <p className="pl-8">
                      <span className="text-indigo-300">"driverSchema"</span>: <span className="text-emerald-300">"User.model.js"</span>,
                    </p>
                    <p className="pl-8">
                      <span className="text-indigo-300">"telemetry"</span>: <span className="text-purple-400">true</span>
                    </p>
                    <p className="pl-4">&#125;</p>
                    <p className="text-purple-400">&#125;</p>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Centralized Control</span>
                    <span className="text-sky-400 font-bold">Production Architecture</span>
                  </div>
                </div>
              </div>

            </div>
          </div>


          {/* Grid for Project 2 & Placeholder Project 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* PROJECT 2 — Employee Commission Dashboard */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-md glass-panel-hover flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-medium">
                    ANALYTICS & DASHBOARD
                  </span>
                  <span className="text-xs font-mono text-slate-400">React + Tailwind</span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {projectsData[1].name}
                  </h3>
                  <p className="text-xs font-mono text-indigo-400 mt-1">
                    {projectsData[1].tagline}
                  </p>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {projectsData[1].description}
                </p>

                {/* Features Pill list */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {projectsData[1].keyFeatures.slice(0, 5).map((feat, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Badges & Actions */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex gap-2">
                  {projectsData[1].techStack.map(t => (
                    <span key={t} className="text-[11px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(projectsData[1])}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>


            {/* PROJECT 3 — Placeholder Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/40 border border-dashed border-slate-800 flex flex-col items-center justify-center text-center space-y-4 min-h-[300px] hover:border-slate-700 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
                <Clock className="w-6 h-6 text-sky-400 animate-pulse" />
              </div>

              <div className="space-y-1 max-w-xs">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  More projects coming soon...
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Currently designing microservice backends, database aggregation tools, and REST API services.
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-400 text-xs font-mono">
                IN ACTIVE DEVELOPMENT
              </span>
            </div>

          </div>

        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
