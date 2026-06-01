"use client";

import { useState } from "react";
import { personal } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Hi Azhar,\n\nMy name is ${form.name}.\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-28 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background orbs */}
      <div className="orb w-[500px] h-[500px] bg-blue-600/8 -bottom-20 -right-20" />

      <div className="container relative z-10">
        <SectionHeader
          badge="Contact"
          title="Let's Build Something"
          highlight="Great Together"
          subtitle="Open to full-time SWE roles, internships, and collaborative projects. Let's talk."
          center
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Left: Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-white mb-4 text-sm">Get In Touch</h3>
              <p className="text-muted text-sm leading-relaxed">
                Whether you have a role that fits my profile, a project to collaborate on, or just want to connect — my inbox is always open. I typically respond within 24 hours.
              </p>
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-blue-500/30 transition-all group card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Mail size={16} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Email</p>
                  <p className="text-muted text-xs font-code">{personal.email}</p>
                </div>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-blue-500/30 transition-all group card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Linkedin size={16} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">LinkedIn</p>
                  <p className="text-muted text-xs font-code">shaik-mohammed-azhar</p>
                </div>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-white/15 transition-all group card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Github size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">GitHub</p>
                  <p className="text-muted text-xs font-code">shaikmohammedazhar</p>
                </div>
              </a>

              <div className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin size={16} className="text-muted" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Location</p>
                  <p className="text-muted text-xs">{personal.location}</p>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="glass-blue rounded-xl p-5 border border-blue-500/15">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-medium">Available for Opportunities</span>
              </div>
              <p className="text-muted text-xs leading-relaxed">
                Actively seeking full-time SWE / Java Full Stack roles. Open to on-site (Hyderabad, Bangalore, Chennai) and remote opportunities across India.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-7 border border-white/5 space-y-4">
            <h3 className="font-semibold text-white mb-2">Send a Message</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted mb-1.5 block">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-muted mb-1.5 block">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-1.5 block">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="e.g. Java Developer Opportunity"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-blue-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-muted mb-1.5 block">Message</label>
              <textarea
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell me about the role or project..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full justify-center"
            >
              {submitted ? (
                <>
                  <CheckCircle size={16} />
                  Opening Mail Client...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
