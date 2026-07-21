"use client";

export default function About() {
  const highlightCards = [
    {
      icon: "🛡️",
      title: "Security-First Focus",
      desc: "Architecting systems with zero-trust protocols, end-to-end data encryption, and OWASP compliance guidelines.",
      span: "md:col-span-1"
    },
    {
      icon: "🏗️",
      title: "Scalable Architecture",
      desc: "Specialized in distributed microservices, caching layers, and database query optimizations for maximum throughput.",
      span: "md:col-span-1"
    },
    {
      icon: "👥",
      title: "Team Leadership",
      desc: "Coordinated cross-functional teams including designers, developers, and writers to deliver enterprise-grade software products.",
      span: "md:col-span-1"
    },
    {
      icon: "⚡",
      title: "Performance Tuning",
      desc: "Delivering sub-second latency and excellent web performance scores through advanced profiling and clean coding practices.",
      span: "md:col-span-1"
    }
  ];

  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative overflow-hidden">
      {/* Glow Decorative Effect */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl -z-10" />

      <div className="space-y-16">
        {/* Section Title */}
        <div className="space-y-4 text-left animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Passionate software engineer combining system security, cloud architecture, and modern frontend design.
          </p>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full" />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Main Narrative - Large Card */}
          <div className="lg:col-span-2 glass-interactive p-8 md:p-10 rounded-3xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Biography</span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-50">
                Building systems that protect and empower users.
              </h3>
              <p className="text-slate-300 leading-relaxed text-base md:text-lg">
                I am a full-stack software engineer with a deep background in designing, developing, and deploying high-performance applications. 
                My focus lies in building systems where security, compliance, and structural integrity are baked-in from line one.
              </p>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                Whether deploying cloud infrastructure, configuring real-time communication modules, or developing intuitive, pixel-perfect user interfaces, 
                I focus on translating complex requirements into robust and maintainable software systems.
              </p>
            </div>
            
            {/* Quick Stat Indicators */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-800/60">
              <div>
                <p className="text-3xl font-extrabold text-cyan-400">5+</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Years Coding</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-violet-400">100%</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Delivery Success</p>
              </div>
            </div>
          </div>

          {/* Side Spotlight Bento Card */}
          <div className="glass-interactive p-8 rounded-3xl flex flex-col justify-between space-y-6 lg:col-span-1">
            <div className="space-y-4">
              <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">Philosophy</span>
              <h3 className="text-2xl font-bold text-slate-50">Engineering Ethics</h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Code should not only run fast; it must be secure, accessible, and structured for scale. I prioritize writing clean, self-documenting code with comprehensive test coverages.
              </p>
            </div>
            
            <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-900 flex items-center gap-4">
              <span className="text-3xl">💻</span>
              <div>
                <p className="text-sm font-bold text-slate-200">Continuous Learner</p>
                <p className="text-xs text-slate-500">Adapting to modern stack trends</p>
              </div>
            </div>
          </div>

          {/* Highlight Cards */}
          {highlightCards.map((card, i) => (
            <div
              key={i}
              className={`glass-interactive p-8 rounded-3xl flex flex-col justify-between space-y-4 ${card.span}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center justify-center text-2xl">
                {card.icon}
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-slate-50">{card.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}