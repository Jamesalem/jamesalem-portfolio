'use client';

import { experiences } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10" />

      <div className="space-y-16">
        {/* Section Header */}
        <div className="space-y-4 text-left animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Building scalable SaaS platforms and orchestrating full-stack applications with engineering precision.
          </p>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full" />
        </div>

        {/* Timeline container */}
        <div className="space-y-12 relative">
          {/* Vertical central tracking line */}
          <div className="absolute left-4 md:left-12 top-2 w-0.5 h-full bg-gradient-to-b from-cyan-500/40 via-violet-500/20 to-transparent rounded-full" />

          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              className="pl-12 md:pl-28 relative group animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Timeline Indicator Node */}
              <div className="absolute left-2.5 md:left-10.5 top-7 w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)] group-hover:scale-125 group-hover:border-violet-400 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.8)] transition-all duration-300 z-10" />

              {/* Glass Card */}
              <div className="glass p-8 rounded-3xl border border-slate-800/80 hover:border-cyan-500/30 shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-cyan-950/10 relative overflow-hidden">
                
                {/* Header Information */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-50 group-hover:text-cyan-400 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <p className="text-base font-semibold text-slate-400 mt-1">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-flex px-4 py-1.5 bg-slate-950 border border-slate-800 rounded-full text-xs font-semibold text-cyan-400 tracking-wider w-fit h-fit shadow-inner">
                    {exp.duration}
                  </span>
                </div>

                {/* Flat Description if exists */}
                {exp.description && (
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base mb-4">
                    {exp.description}
                  </p>
                )}

                {/* Achievements List */}
                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="space-y-3.5">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm md:text-base leading-relaxed">
                        <span className="text-cyan-400 mt-1.5 flex-shrink-0">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Decorative Ambient Background Radial shine */}
                <div className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
