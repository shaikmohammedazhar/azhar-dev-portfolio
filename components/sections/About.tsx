"use client";

import { about, personal, whyHireMe } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Rocket, Award, Code2, Brain } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Rocket, Award, Code2, Brain,
};

export function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="container">
        <SectionHeader
          badge="About Me"
          title="From Curious Student to"
          highlight="Full-Stack Engineer"
          subtitle="My journey is defined by building real things — not just collecting certificates."
        />

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Story */}
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-muted leading-relaxed text-[15px]">
                {p}
              </p>
            ))}

            <div className="flex flex-wrap gap-3 pt-4">
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2.5 px-5">
                View LinkedIn
              </a>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm py-2.5 px-5">
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4">
            {about.highlights.map((h, i) => (
              <div
                key={i}
                className="glass rounded-xl p-6 border border-white/5 card-hover flex flex-col justify-between"
              >
                <div className="text-2xl font-bold gradient-text mb-1">{h.value}</div>
                <div className="text-muted text-sm">{h.label}</div>
              </div>
            ))}

            <div className="col-span-2 glass-blue rounded-xl p-5 border border-blue-500/15">
              <p className="text-sm font-code text-blue-300 leading-relaxed">
                <span className="text-muted">// Currently working on</span>
                <br />
                <span className="text-white">System Design</span> +{" "}
                <span className="text-white">Advanced Spring Boot</span> +{" "}
                <span className="text-white">DSA for SWE interviews</span>
              </p>
            </div>
          </div>
        </div>

        {/* Why Hire Me */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-primary" />
            Why Hire Me
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyHireMe.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <div
                  key={i}
                  className="glass rounded-xl p-6 border border-white/5 card-hover group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                    <Icon size={18} className="text-blue-400" />
                  </div>
                  <h4 className="font-semibold text-white text-sm mb-2">{item.title}</h4>
                  <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
