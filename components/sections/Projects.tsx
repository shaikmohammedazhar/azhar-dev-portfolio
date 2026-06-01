"use client";

import { projects } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { useState } from "react";

export function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container">
        <SectionHeader
          badge="Featured Projects"
          title="What I've"
          highlight="Built"
          subtitle="Real-world applications demonstrating full-stack engineering, API design, and database integration."
        />

        <div className="space-y-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="glass rounded-2xl border border-white/5 overflow-hidden card-hover group"
              style={{ borderColor: expanded === project.id ? `${project.accent}30` : undefined }}
            >
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  {/* Left */}
                  <div className="flex-1">
                    {/* Project number + type */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-code text-xs text-muted">0{i + 1}</span>
                      <div className="h-px w-8 bg-border" />
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded-md"
                        style={{ background: `${project.accent}15`, color: project.accent, border: `1px solid ${project.accent}25` }}
                      >
                        {project.type}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{project.title}</h3>
                    <p className="text-sm font-medium mb-4" style={{ color: project.accent }}>
                      {project.subtitle}
                    </p>
                    <p className="text-muted text-[15px] leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-md text-xs font-code font-medium"
                          style={{ background: `${project.accent}10`, color: project.accent, border: `1px solid ${project.accent}20` }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost text-sm py-2 px-4"
                      >
                        <Github size={14} />
                        Source Code
                      </a>
                      <button
                        onClick={() => setExpanded(expanded === project.id ? null : project.id)}
                        className="flex items-center gap-1.5 text-sm font-medium transition-colors"
                        style={{ color: project.accent }}
                      >
                        {expanded === project.id ? "Show Less" : "View Details"}
                        <ArrowRight size={14} className={`transition-transform ${expanded === project.id ? "rotate-90" : ""}`} />
                      </button>
                    </div>
                  </div>

                  {/* Right: Metrics */}
                  <div className="lg:w-64 flex-shrink-0">
                    <div
                      className="rounded-xl p-5 border space-y-4"
                      style={{ background: `${project.accent}06`, borderColor: `${project.accent}20` }}
                    >
                      <p className="text-xs font-code uppercase tracking-widest" style={{ color: project.accent }}>
                        Impact Metrics
                      </p>
                      {project.metrics.map((m, mi) => (
                        <div key={mi} className="flex flex-col">
                          <span className="text-xl font-bold text-white">{m.value}</span>
                          <span className="text-muted text-xs">{m.label}</span>
                          <div className="mt-1 h-px w-full" style={{ background: `${project.accent}20` }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Expanded details */}
                {expanded === project.id && (
                  <div className="mt-8 pt-8 border-t border-border grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-4">Technical Highlights</h4>
                      <ul className="space-y-2">
                        {project.highlights.map((h, hi) => (
                          <li key={hi} className="flex items-start gap-2.5 text-sm text-muted">
                            <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: project.accent }} />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-4">Business Impact</h4>
                      <p className="text-sm text-muted leading-relaxed">{project.impact}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="https://github.com/shaikmohammedazhar" target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={16} />
            View All Repositories
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
