'use client'

import { useState } from 'react'
import { Server, Database, Lock, Cpu, Globe, ArrowRight, Layers, CheckCircle2, Shield } from 'lucide-react'

const architectureNodes = [
  {
    id: 'client',
    label: 'Client (UI)',
    sub: 'Browser / Device',
    tech: 'React.js',
    icon: Globe,
    color: 'border-purple-500/50 text-purple-400 bg-purple-500/10',
    desc: 'React client issues asynchronous HTTP fetch requests with headers & payload data.',
  },
  {
    id: 'rest',
    label: 'REST API',
    sub: 'HTTP Endpoints',
    tech: 'JSON Payload',
    icon: ArrowRight,
    color: 'border-sky-500/50 text-sky-400 bg-sky-500/10',
    desc: 'Clean RESTful routes handling GET, POST, PUT, DELETE operations with HTTP status codes.',
  },
  {
    id: 'express',
    label: 'Express.js',
    sub: 'Routing & Middleware',
    tech: 'Router / Auth',
    icon: Server,
    color: 'border-indigo-500/50 text-indigo-400 bg-indigo-500/10',
    desc: 'Middleware pipeline managing JWT verification, CORS policy, body parsing, and error catching.',
  },
  {
    id: 'node',
    label: 'Node.js',
    sub: 'Runtime Engine',
    tech: 'Async Event Loop',
    icon: Cpu,
    color: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10',
    desc: 'Non-blocking I/O runtime executing business logic and orchestrating database queries.',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    sub: 'NoSQL Database',
    tech: 'Mongoose ODM',
    icon: Database,
    color: 'border-teal-500/50 text-teal-400 bg-teal-500/10',
    desc: 'Persistent document database storing structured collections with schema validations.',
  },
]

const systemComponents = [
  {
    title: 'API Layer',
    subtitle: 'REST APIs & HTTP Methods',
    icon: Globe,
    tech: 'REST / JSON / HTTP',
    desc: 'Designing intuitive, consistent URL endpoints following REST standards. Handling request body parsing, query params, and returning structured JSON responses.',
  },
  {
    title: 'Business Logic',
    subtitle: 'Node.js + Express.js Controllers',
    icon: Server,
    tech: 'Node.js / Express',
    desc: 'Decoupling application code into controllers, services, and route modules for high maintainability and systematic error propagation.',
  },
  {
    title: 'Database & Data Modeling',
    subtitle: 'MongoDB & Mongoose Schema',
    icon: Database,
    tech: 'MongoDB / Aggregation',
    desc: 'Crafting optimized MongoDB collection schemas with strict type validation, indexing key fields, and writing aggregation pipelines for analytics.',
  },
  {
    title: 'Authentication & Security',
    subtitle: 'Secure User Access Control',
    icon: Lock,
    tech: 'JWT / Password Hashing',
    desc: 'Implementing JSON Web Tokens (JWT) for stateless authentication, salted password hashing, and role-based route protection middleware.',
  },
  {
    title: 'Data Operations & Integrity',
    subtitle: 'CRUD Operations & Validation',
    icon: Shield,
    tech: 'Validation / Error Handling',
    desc: 'Sanitizing input payloads to prevent injection, enforcing required constraints, and catching exceptions gracefully without crashing the server process.',
  },
]

export default function BackendArchitecture() {
  const [selectedNode, setSelectedNode] = useState<string>('express')

  const activeNodeInfo = architectureNodes.find(n => n.id === selectedNode) || architectureNodes[2]

  return (
    <section id="architecture" className="py-20 bg-[#0B0F17] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
            <Server className="w-3.5 h-3.5" />
            <span>BACKEND SYSTEMS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            I don't just build interfaces.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400">
              I build the systems behind them.
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Understanding full-stack data flow from client requests down to database persistence.
          </p>
        </div>

        {/* Interactive Data Flow Diagram */}
        <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl glass-panel space-y-8 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <span className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider">
                Interactive Client-Server Data Flow
              </span>
            </div>
            <span className="text-[11px] font-mono text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/20">
              Click any node to inspect logic
            </span>
          </div>

          {/* Diagram Nodes Chain */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-center">
            {architectureNodes.map((node, index) => {
              const Icon = node.icon
              const isSelected = selectedNode === node.id
              return (
                <div key={node.id} className="flex items-center">
                  <button
                    onClick={() => setSelectedNode(node.id)}
                    className={`w-full p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center text-center space-y-2 cursor-pointer ${
                      isSelected
                        ? 'bg-slate-800 border-sky-500 shadow-lg shadow-sky-500/20 scale-105'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl border ${node.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-tight">{node.label}</h4>
                      <p className="text-[10px] font-mono text-slate-400">{node.tech}</p>
                    </div>
                  </button>
                </div>
              )
            })}
          </div>

          {/* Node Active Inspector Box */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs">
            <div className="space-y-1">
              <span className="text-slate-500 text-[10px] uppercase tracking-wider">Inspecting Component</span>
              <p className="text-slate-100 font-bold text-sm font-sans text-sky-300">
                {activeNodeInfo.label} — <span className="font-mono text-xs text-indigo-400">{activeNodeInfo.tech}</span>
              </p>
              <p className="text-slate-400 font-sans text-xs">{activeNodeInfo.desc}</p>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400 text-[11px] shrink-0 font-bold">
              ✓ Active Workflow Stage
            </div>
          </div>
        </div>

        {/* Detailed Backend Components Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systemComponents.map((comp) => {
            const Icon = comp.icon
            return (
              <div
                key={comp.title}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-4 glass-panel-hover"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-sky-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">{comp.title}</h3>
                    <span className="text-[11px] font-mono text-slate-400">{comp.subtitle}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {comp.desc}
                </p>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-sky-400">
                  <span>Stack:</span>
                  <span className="text-slate-300 font-medium">{comp.tech}</span>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
