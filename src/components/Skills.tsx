"use client";

import { skillCategories } from '@/data/skills';

export default function Skills() {
  // Helper to render distinct icons for each category
  const renderIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'frontend':
        return (
          <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
      case 'backend & database':
        return (
          <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
        );
      case 'security & compliance':
        return (
          <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        );
      case 'devops & tools':
      default:
        return (
          <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
          </svg>
        );
    }
  };

  return (
    <section id="skills" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative overflow-hidden">
      {/* Background Decorative glow */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10" />

      <div className="space-y-16">
        {/* Title */}
        <div className="space-y-4 text-center animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive technical toolkit built through years of hands-on full-stack development and system engineering.
          </p>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full mx-auto" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, i) => (
            <div
              key={category.name}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="glass-interactive p-8 rounded-3xl h-full flex flex-col justify-between">
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-900 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      {renderIcon(category.name)}
                    </div>
                    <h3 className="text-xl font-bold text-slate-50 group-hover:text-cyan-400 transition-colors duration-300">
                      {category.name}
                    </h3>
                  </div>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-slate-950/40 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 rounded-xl text-sm font-medium border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Corner Ambient Shine */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
