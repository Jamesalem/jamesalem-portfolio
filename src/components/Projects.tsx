import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl -z-10" />

      <div className="space-y-16">
        {/* Section Title */}
        <div className="space-y-4 text-left animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            A showcase of production-ready SaaS systems engineered for scale, usability, and robust performance.
          </p>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full" />
        </div>

        {/* Projects Grid - Balanced 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}