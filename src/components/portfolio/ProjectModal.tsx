'use client'

import { X, ExternalLink, Github, CheckCircle2, Server, Layers, ShieldCheck, Database } from 'lucide-react'

export interface ProjectData {
  id: string
  name: string
  tagline: string
  description: string
  problemSolved: string
  techStack: string[]
  keyFeatures: string[]
  githubUrl: string
  liveDemoUrl: string
  isPrimary?: boolean
  architectureNotes?: string[]
}

interface ProjectModalProps {
  project: ProjectData | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          {project.isPrimary && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              FLAGSHIP FULL-STACK PROJECT
            </span>
          )}
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {project.name}
          </h3>
          <p className="text-sm font-mono text-sky-400">{project.tagline}</p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Description & Problem Solved */}
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-sky-400">
              Overview & Scope
            </h4>
            <p>{project.description}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-indigo-400">
              Problem Solved
            </h4>
            <p>{project.problemSolved}</p>
          </div>
        </div>

        {/* Key Features List */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-sm tracking-tight flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            Key Technical Features
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans text-xs">
            {project.keyFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Source Code</span>
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:opacity-95 text-white text-xs font-semibold transition-opacity shadow-lg shadow-sky-500/20"
            >
              <span>Live Demonstration</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

      </div>
    </div>
  )
}
