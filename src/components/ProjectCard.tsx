"use client";

import { Project } from '@/types';
import Image from 'next/image';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-slate-950/40 border border-slate-900 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(6,182,212,0.15)] flex flex-col h-full">
      
      {/* Visual Header / Image Cover */}
      <div className="relative w-full h-52 overflow-hidden bg-slate-900 border-b border-slate-900">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={project.id === '1'}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-950 text-slate-500 text-xs font-mono uppercase tracking-[0.2em]">
            No Preview Available
          </div>
        )}
        {/* Soft Dark Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
      </div>

      {/* Main Content Area */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          {/* Title & Accent */}
          <div className="flex justify-between items-start gap-4">
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-50 group-hover:text-cyan-400 transition-colors duration-300">
              {project.title}
            </h3>
            <span className="w-2 h-2 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-300" />
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            {project.description}
          </p>

          {/* Challenge & Solution Blocks */}
          <div className="grid grid-cols-1 gap-3 pt-4 border-t border-slate-900">
            {project.problem && (
              <div className="p-3.5 rounded-2xl bg-rose-500/5 border border-rose-500/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  The Challenge
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  {project.problem}
                </p>
              </div>
            )}

            {project.solution && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  The Solution
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  {project.solution}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tech Stack & Navigation Footer */}
        <div className="space-y-4 pt-4 border-t border-slate-900">
          <div className="flex flex-wrap gap-2">
            {project.technologies?.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-slate-900 text-slate-400 rounded-full text-xs font-medium border border-slate-800/80 group-hover:border-cyan-500/20 group-hover:text-cyan-300 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors duration-300 group/link"
              >
                <svg className="w-5 h-5 text-cyan-400 group-hover/link:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View Repository
              </a>
            )}

            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest group-hover:text-cyan-500/50 transition-colors duration-300">
              ID // 0{project.id}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}