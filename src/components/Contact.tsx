"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative overflow-hidden">
      {/* Background Decorative Glow Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto space-y-16 animate-fade-in-up">
        {/* Contact glass Card */}
        <div className="relative group">
          {/* Outer glowing frame */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 rounded-3xl blur-xl opacity-10 group-hover:opacity-20 transition duration-1000 -z-10" />
          
          <div className="glass p-8 md:p-14 rounded-3xl border border-slate-800/80 text-center space-y-10 shadow-2xl">
            {/* Header */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Connect</span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Let&apos;s Build Something <span className="gradient-text">Exceptional</span>
              </h2>
              <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full mx-auto" />
            </div>

            {/* Description */}
            <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              I am always open to discussing full-stack systems engineering, SaaS product development, 
              or new collaborative opportunities. Let&apos;s discuss how we can work together.
            </p>

            {/* Premium CTA Link Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {/* Mail Link */}
              <a
                href="mailto:jamesalemgroup@gmail.com"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-slate-950 border border-slate-900 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 font-bold group/btn shadow-inner"
              >
                <svg className="w-5 h-5 text-slate-400 group-hover/btn:text-cyan-400 group-hover/btn:scale-110 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Me
              </a>

              {/* GitHub Link */}
              <a
                href="https://github.com/Jamesalem"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-slate-950 border border-slate-900 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 font-bold group/btn shadow-inner"
              >
                <svg className="w-5 h-5 text-slate-400 group-hover/btn:text-cyan-400 group-hover/btn:scale-110 transition-all duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>

              {/* LinkedIn Link */}
              <a
                href="https://www.linkedin.com/in/iyanuoluwa-akeju"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-slate-950 border border-slate-900 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 font-bold group/btn shadow-inner"
              >
                <svg className="w-5 h-5 text-slate-400 group-hover/btn:text-cyan-400 group-hover/btn:scale-110 transition-all duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.25-.129.599-.129.948v5.419h-3.554s.05-8.746 0-9.637h3.554v1.36c.425-.654 1.187-1.586 2.882-1.586 2.105 0 3.681 1.376 3.681 4.338v5.525zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.915-1.71 1.144 0 1.915.755 1.915 1.71 0 .951-.771 1.71-1.915 1.71zm1.586 11.597H3.751V9.67h3.172v10.782zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Telemetry Stats Grid */}
        <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-900/60 max-w-3xl mx-auto">
          <div className="text-center space-y-1">
            <p className="text-2xl md:text-3xl font-extrabold text-cyan-400">5+</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Years Active</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-2xl md:text-3xl font-extrabold text-violet-400">30+</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">SaaS Solutions</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-2xl md:text-3xl font-extrabold text-pink-400">100%</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Clean Code SLA</p>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center pt-10 border-t border-slate-900/60">
          <p className="text-slate-600 text-xs font-medium tracking-wide">
            © 2026 Iyanuoluwa Akeju. All rights reserved. | Built with Next.js, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}