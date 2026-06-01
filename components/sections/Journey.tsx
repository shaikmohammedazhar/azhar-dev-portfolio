"use client";

import { journey, currentlyLearning, philosophy, strengths } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Zap, GitBranch, Shield, Users, Target, TrendingUp, Quote } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Zap, GitBranch, Shield, Users, Target, TrendingUp,
};

export function Journey() {
  return (
    <section id="journey" className="py-28 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container">
        <SectionHeader
          badge="My Journey"
          title="Engineering"
          highlight="Growth Timeline"
          subtitle="A deliberate path from fundamentals to full-stack engineering — built through hands-on experience."
        />

        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Timeline */}
          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-8 font-code">
              Learning Progression
            </h3>
            <div className="space-y-0">
              {journey.map((item, i) => (
                <div key={i} className="relative flex gap-5 pb-8">
                  {/* Line */}
                  {i < journey.length - 1 && (
                    <div className="absolute left-4 top-8 bottom-0 w-px bg-gradient-to-b from-blue-500/40 to-transparent" />
                  )}
                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full border-2 border-blue-500/40 bg-bg flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                  </div>
                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-code text-xs text-blue-500">{item.step}</span>
                      <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                    </div>
                    <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths + Currently Learning */}
          <div className="space-y-8">
            {/* Strengths */}
            <div>
              <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-6 font-code">
                Core Strengths
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {strengths.map((s, i) => {
                  const Icon = iconMap[s.icon] || Zap;
                  return (
                    <div key={i} className="glass rounded-xl p-4 border border-white/5 card-hover group">
                      <Icon size={16} className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                      <h4 className="text-white text-xs font-semibold mb-1">{s.title}</h4>
                      <p className="text-muted text-xs leading-relaxed hidden sm:block">{s.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Currently Learning */}
            <div>
              <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-4 font-code">
                Currently Learning
              </h3>
              <div className="glass-blue rounded-xl p-5 border border-blue-500/15">
                <div className="space-y-2.5">
                  {currentlyLearning.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-blue-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0 animate-pulse" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="glass rounded-2xl p-8 md:p-12 border border-white/5 relative overflow-hidden">
          <div className="orb w-80 h-80 bg-blue-600/8 -top-20 -right-20" />

          <div className="relative z-10">
            <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-8 font-code text-center">
              Software Engineering Philosophy
            </h3>

            {/* Quote */}
            <div className="text-center mb-12">
              <Quote size={32} className="text-blue-500/30 mx-auto mb-4" />
              <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto italic">
                &ldquo;{philosophy.quote}&rdquo;
              </p>
            </div>

            {/* Principles */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {philosophy.principles.map((p, i) => (
                <div key={i} className="glass rounded-xl p-5 border border-white/5 text-center">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-3">
                    <span className="font-code text-blue-400 text-xs font-bold">0{i + 1}</span>
                  </div>
                  <h4 className="font-semibold text-white text-sm mb-2">{p.title}</h4>
                  <p className="text-muted text-xs leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
