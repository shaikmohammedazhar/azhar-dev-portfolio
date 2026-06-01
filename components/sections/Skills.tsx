"use client";

import { skills } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Server, Monitor, Database, Wrench, Layers } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Server, Monitor, Database, Tool: Wrench, Layers,
};

export function Skills() {
  return (
    <section id="skills" className="py-28 relative">
      {/* Subtle separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container">
        <SectionHeader
          badge="Tech Stack"
          title="Skills &"
          highlight="Technologies"
          subtitle="The tools and frameworks I use to build reliable, scalable full-stack applications."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skillGroup, i) => {
            const Icon = iconMap[skillGroup.icon] || Server;
            return (
              <div
                key={i}
                className="glass rounded-2xl p-6 border border-white/5 card-hover group relative overflow-hidden"
              >
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${skillGroup.color}15 0%, transparent 70%)`,
                  }}
                />

                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${skillGroup.color}15`, border: `1px solid ${skillGroup.color}25` }}
                  >
                    <Icon size={18} style={{ color: skillGroup.color }} />
                  </div>
                  <h3 className="font-semibold text-white text-sm">{skillGroup.category}</h3>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item, j) => (
                    <span
                      key={j}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 hover:scale-105 cursor-default"
                      style={{
                        background: `${skillGroup.color}10`,
                        border: `1px solid ${skillGroup.color}20`,
                        color: skillGroup.color,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Currently Learning card */}
          <div className="glass-blue rounded-2xl p-6 border border-blue-500/15 card-hover">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                <span className="text-blue-400 text-lg">📚</span>
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Currently Learning</h3>
                <p className="text-blue-400/60 text-xs font-code">In Progress</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {["System Design", "Spring Security", "Next.js", "AWS Fundamentals", "Docker", "Microservices"].map((item, j) => (
                <span
                  key={j}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-500/10 border border-blue-500/20 text-blue-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tech strip */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-muted text-xs font-code mb-4 tracking-widest uppercase">Primary Stack</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Java 17", "Spring Boot 3", "React 18", "MySQL 8", "REST APIs", "JWT", "Git", "ServiceNow"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full glass border border-white/8 text-sm text-muted hover:text-white hover:border-blue-500/30 transition-all font-code"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
