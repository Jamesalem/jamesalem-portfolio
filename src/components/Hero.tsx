"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [requestCount, setRequestCount] = useState(128094);
  const [latency, setLatency] = useState(14);

  // Telemetry updates simulation for interactive UI feeling
  useEffect(() => {
    const interval = setInterval(() => {
      setRequestCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
      setLatency(() => Math.floor(Math.random() * 5) + 11);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-16 relative overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl -z-10 animate-float-reverse" />

      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left: Introduction */}
        <div className="lg:col-span-7 space-y-8 text-left animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-cyan-500/20 text-xs font-semibold text-cyan-300 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse telemetry-indicator" />
            Available for New Opportunities
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[0.95]">
              <span className="text-slate-50">Iyanuoluwa</span>
              <br />
              <span className="gradient-text">Akeju</span>
            </h1>
            <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 rounded-full" />
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-cyan-400 uppercase tracking-wide">
              Full-Stack Engineer & Systems Architect
            </h2>

            <p className="max-w-2xl text-slate-300 text-base md:text-lg leading-relaxed">
              I architect, build, and optimize high-throughput, secure web and SaaS systems. 
              Specializing in scalable cloud architectures, web security standards, and responsive user-centric experiences.
            </p>
          </div>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 text-slate-950 hover:text-white px-8 py-4 font-bold rounded-xl transition-all duration-300 transform hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Work
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center justify-center border-2 border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 px-8 py-4 font-bold rounded-xl transition-all duration-300 hover:bg-cyan-500/5"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right: Premium Telemetry Mock Dashboard */}
        <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none animate-slide-in-right">
          <div className="relative group">
            {/* Ambient behind-glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition duration-1000 -z-10" />
            
            {/* Terminal Container */}
            <div className="glass rounded-2xl border border-slate-800/80 overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-900 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-xs font-mono text-slate-500">system_telemetry.sh</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">Sync Live</span>
                </div>
              </div>

              {/* Terminal content */}
              <div className="p-6 font-mono text-xs md:text-sm space-y-4 text-slate-300">
                <div className="space-y-1">
                  <p className="text-slate-500"># System specifications & node details</p>
                  <p><span className="text-cyan-400">node_id:</span> <span className="text-slate-100">us-east-srv.jamesalem.dev</span></p>
                  <p><span className="text-cyan-400">database:</span> <span className="text-emerald-400">PostgreSQL (Primary Sync OK)</span></p>
                </div>

                <div className="h-[1px] bg-slate-900" />

                <div className="space-y-2">
                  <p className="text-slate-500"># Live telemetry monitors</p>
                  
                  {/* Metric 1 */}
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-400">API Requests (24h)</span>
                    <span className="text-slate-100 font-bold">{requestCount.toLocaleString()}</span>
                  </div>
                  
                  {/* Metric 2 */}
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-400">WebSocket Channels</span>
                    <span className="text-violet-400 font-bold">142 Stream Links</span>
                  </div>

                  {/* Metric 3 */}
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-400">Avg response latency</span>
                    <span className={`${latency < 13 ? "text-emerald-400" : "text-cyan-400"} font-bold`}>{latency} ms</span>
                  </div>

                  {/* Metric 4 */}
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-400">Security Firewall</span>
                    <span className="inline-flex px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[10px] font-bold border border-emerald-500/20">OWASP OK</span>
                  </div>
                </div>

                <div className="h-[1px] bg-slate-900" />

                {/* Simulated pulse graph */}
                <div className="space-y-2">
                  <p className="text-slate-500"># Memory load snapshot</p>
                  <div className="flex items-end gap-1 h-16 pt-2">
                    {[35, 45, 30, 60, 50, 40, 75, 90, 65, 55, 70, 45, 60, 80, 50].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-cyan-600 via-blue-500 to-violet-500 transition-all duration-500"
                        style={{ height: `${height}%`, opacity: 0.3 + (height / 150) }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}