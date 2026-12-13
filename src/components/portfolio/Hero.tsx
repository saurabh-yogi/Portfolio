'use client'

import { useState } from 'react'
import { ArrowRight, Terminal, Server, Database, Code, CheckCircle, Play, Sparkles } from 'lucide-react'

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'api' | 'architecture' | 'schema'>('api')
  const [apiResponseStatus, setApiResponseStatus] = useState(200)

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-grid-pattern">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-slate-200">
                Open to Opportunities
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-[11px] font-mono text-sky-400">BCA Student & Developer</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400">
                  Saurabh Yogi
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-200 tracking-tight leading-snug">
                I build scalable web applications and backend systems.
              </p>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl font-normal leading-relaxed">
              Full-Stack Developer focused on <span className="text-slate-200 font-medium underline decoration-sky-500/50 underline-offset-4">Node.js</span>,{' '}
              <span className="text-slate-200 font-medium underline decoration-indigo-500/50 underline-offset-4">Express.js</span>,{' '}
              <span className="text-slate-200 font-medium underline decoration-emerald-500/50 underline-offset-4">MongoDB</span>,{' '}
              <span className="text-slate-200 font-medium underline decoration-purple-500/50 underline-offset-4">React.js</span> and structured problem solving.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 rounded-xl hover:opacity-95 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-200 active:scale-95"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl hover:text-white transition-all duration-200 active:scale-95"
              >
                <span>Let's Connect</span>
              </a>
            </div>

            {/* Quick Micro Stats / Badges */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-sky-400" />
                <span>RESTful APIs & CRUD</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>MongoDB Schemas</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-indigo-400" />
                <span>Modern React Dashboards</span>
              </div>
            </div>
          </div>

          {/* Right Column: Developer Code & Terminal Visualizer */}
          <div className="lg:col-span-5 relative">

            {/* Floating Tech Badges around the code editor */}
            <div className="hidden sm:flex absolute -top-5 -left-4 z-20 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-sky-500/40 text-sky-300 text-xs font-mono shadow-xl animate-float-slow backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-sky-400"></span>
              Node.js
            </div>

            <div className="hidden sm:flex absolute top-1/4 -right-4 z-20 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-indigo-500/40 text-indigo-300 text-xs font-mono shadow-xl animate-float-delayed backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
              Express.js
            </div>

            <div className="hidden sm:flex absolute bottom-12 -left-6 z-20 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-emerald-500/40 text-emerald-300 text-xs font-mono shadow-xl animate-float-slow backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              MongoDB
            </div>

            <div className="hidden sm:flex absolute -bottom-4 right-8 z-20 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-purple-500/40 text-purple-300 text-xs font-mono shadow-xl animate-float-delayed backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-purple-400"></span>
              React.js
            </div>

            {/* Code Terminal Window Card */}
            <div className="relative rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden glass-panel">
              
              {/* Terminal Header */}
              <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-sky-400" />
                    server.js — REST API Server
                  </span>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setActiveTab('api')}
                    className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors ${
                      activeTab === 'api' ? 'bg-sky-500/20 text-sky-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    API Route
                  </button>
                  <button
                    onClick={() => setActiveTab('schema')}
                    className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors ${
                      activeTab === 'schema' ? 'bg-indigo-500/20 text-indigo-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Schema
                  </button>
                </div>
              </div>

              {/* Code Snippet Content */}
              <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto text-slate-300 min-h-[300px]">
                {activeTab === 'api' && (
                  <div className="space-y-2">
                    <p className="text-slate-500">// Express REST API Route Controller</p>
                    <p>
                      <span className="text-purple-400">const</span> express = <span className="text-sky-400">require</span>(<span className="text-emerald-300">'express'</span>);
                    </p>
                    <p>
                      <span className="text-purple-400">const</span> router = express.<span className="text-indigo-300">Router</span>();
                    </p>
                    <p>
                      <span className="text-purple-400">const</span> Vehicle = <span className="text-sky-400">require</span>(<span className="text-emerald-300">'../models/Vehicle'</span>);
                    </p>
                    <br />
                    <p className="text-slate-500">// GET /api/v1/fleet/status</p>
                    <p>
                      router.<span className="text-emerald-400">get</span>(<span className="text-emerald-300">'/fleet/status'</span>, <span className="text-purple-400">async</span> (req, res, next) &#123;
                    </p>
                    <p className="pl-4">
                      <span className="text-purple-400">try</span> &#123;
                    </p>
                    <p className="pl-8 text-slate-400">
                      <span className="text-purple-400">const</span> metrics = <span className="text-purple-400">await</span> Vehicle.<span className="text-sky-300 font-semibold">aggregate</span>([
                    </p>
                    <p className="pl-12 text-slate-400">
                      &#123; <span className="text-rose-400">$group</span>: &#123; _id: <span className="text-emerald-300">'$status'</span>, count: &#123; <span className="text-rose-400">$sum</span>: 1 &#125; &#125; &#125;
                    </p>
                    <p className="pl-8 text-slate-400">]);</p>
                    <p className="pl-8">
                      res.<span className="text-sky-400">status</span>(<span className="text-amber-300">200</span>).<span className="text-sky-400">json</span>(&#123;
                    </p>
                    <p className="pl-12 text-emerald-300">
                      success: <span className="text-purple-400">true</span>,
                    </p>
                    <p className="pl-12 text-slate-300">
                      developer: <span className="text-emerald-300">'Saurabh Yogi'</span>,
                    </p>
                    <p className="pl-12 text-slate-300">
                      systemState: <span className="text-emerald-300">'Operational'</span>,
                    </p>
                    <p className="pl-12 text-slate-300">data: metrics</p>
                    <p className="pl-8">&#125;);</p>
                    <p className="pl-4">
                      &#125; <span className="text-purple-400">catch</span> (error) &#123; <span className="text-indigo-300">next</span>(error); &#125;
                    </p>
                    <p>&#125;);</p>
                  </div>
                )}

                {activeTab === 'schema' && (
                  <div className="space-y-2">
                    <p className="text-slate-500">// MongoDB Mongoose Schema Design</p>
                    <p>
                      <span className="text-purple-400">const</span> mongoose = <span className="text-sky-400">require</span>(<span className="text-emerald-300">'mongoose'</span>);
                    </p>
                    <br />
                    <p>
                      <span className="text-purple-400">const</span> FleetSchema = <span className="text-purple-400">new</span> mongoose.<span className="text-indigo-300">Schema</span>(&#123;
                    </p>
                    <p className="pl-4 text-slate-300">
                      vehicleId: &#123; type: String, required: <span className="text-purple-400">true</span>, unique: <span className="text-purple-400">true</span> &#125;,
                    </p>
                    <p className="pl-4 text-slate-300">
                      driver: &#123; type: mongoose.Schema.Types.ObjectId, ref: <span className="text-emerald-300">'User'</span> &#125;,
                    </p>
                    <p className="pl-4 text-slate-300">
                      status: &#123; type: String, enum: [<span className="text-emerald-300">'Active'</span>, <span className="text-emerald-300">'Maintenance'</span>, <span className="text-emerald-300">'Idle'</span>], default: <span className="text-emerald-300">'Active'</span> &#125;,
                    </p>
                    <p className="pl-4 text-slate-300">
                      telemetry: &#123; fuelLevel: Number, speed: Number, lat: Number, lng: Number &#125;
                    </p>
                    <p>&#125;, &#123; timestamps: <span className="text-purple-400">true</span> &#125;);</p>
                  </div>
                )}
              </div>

              {/* Terminal Footer Status Bar */}
              <div className="px-4 py-2.5 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>HTTP 200 OK — REST API Active</span>
                </div>
                <span className="text-sky-400 font-semibold">Node.js v20.x</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
