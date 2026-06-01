"use client";

import { certifications, education } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Award, Code2, Cpu, GraduationCap, BookOpen, CheckCircle } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Award, Code2, Cpu, GraduationCap, BookOpen,
};

export function Certifications() {
  return (
    <section id="certifications" className="py-28 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container">
        <SectionHeader
          badge="Credentials"
          title="Certifications &"
          highlight="Education"
          subtitle="Verified credentials that complement hands-on project experience."
        />

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-5 mb-20">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] || Award;
            return (
              <div
                key={i}
                className="glass rounded-2xl p-6 border border-white/5 card-hover group relative overflow-hidden"
              >
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle, ${cert.color}12 0%, transparent 70%)` }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}25` }}
                  >
                    <Icon size={22} style={{ color: cert.color }} />
                  </div>

                  {/* Badge */}
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-md text-xs font-medium mb-4"
                    style={{ background: `${cert.color}12`, color: cert.color, border: `1px solid ${cert.color}20` }}
                  >
                    {cert.badge}
                  </span>

                  <h3 className="font-bold text-white text-sm mb-1 leading-snug">{cert.title}</h3>
                  <p className="font-code text-xs mb-4" style={{ color: cert.color }}>
                    {cert.issuer} · {cert.year}
                  </p>
                  <p className="text-muted text-sm leading-relaxed">{cert.description}</p>

                  {/* Verified mark */}
                  <div className="mt-5 flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
                    <CheckCircle size={12} />
                    Verified Credential
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Education */}
        <div>
          <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-8 font-code flex items-center gap-3">
            <span className="w-6 h-px bg-border" />
            Academic Background
          </h3>

          <div className="space-y-4">
            {education.map((edu, i) => {
              const Icon = iconMap[edu.icon] || GraduationCap;
              const isPrimary = edu.type === "primary";

              return (
                <div
                  key={i}
                  className={`rounded-2xl p-6 border card-hover flex flex-col sm:flex-row sm:items-center gap-5 ${
                    isPrimary
                      ? "glass-blue border-blue-500/15"
                      : "glass border-white/5"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isPrimary
                        ? "bg-blue-500/15 border border-blue-500/25"
                        : "bg-white/5 border border-white/10"
                    }`}
                  >
                    <Icon size={20} className={isPrimary ? "text-blue-400" : "text-muted"} />
                  </div>

                  <div className="flex-1">
                    <h4 className="font-semibold text-white text-sm mb-0.5">{edu.degree}</h4>
                    <p className="text-muted text-sm">{edu.institution}</p>
                  </div>

                  <div className="text-right">
                    <div className={`text-base font-bold ${isPrimary ? "gradient-text" : "text-white"}`}>
                      {edu.score}
                    </div>
                    <div className="text-muted text-xs font-code">{edu.period}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
