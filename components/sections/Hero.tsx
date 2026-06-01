"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { personal } from "@/data/portfolio";
import { Github, Linkedin, Mail, MapPin, ChevronDown, Download } from "lucide-react";

const roles = [
  "Java Full Stack Developer",
  "Spring Boot Engineer",
  "React Developer",
  "Software Engineer",
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [cursorVisible, setCursorVisible] = useState(true);
  const mousePos = useRef({ x: 0, y: 0 });
  const glowRef = useRef<HTMLDivElement>(null);

  // Typewriter
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (typing) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 30);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  // Cursor glow follow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid">
      {/* Background orbs */}
      <div className="orb w-[600px] h-[600px] bg-blue-600/10 top-[-100px] right-[-100px]" />
      <div className="orb w-[400px] h-[400px] bg-blue-500/8 bottom-[100px] left-[-50px]" />
      <div className="orb w-[300px] h-[300px] bg-indigo-600/10 top-[40%] left-[10%]" />

      {/* Cursor glow */}
      <div ref={glowRef} className="cursor-glow" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="container relative z-10 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue mb-8 text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
              <span className="text-blue-300 font-medium">Open to Software Engineering Roles</span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-4 tracking-tight">
              Hi, I&apos;m{" "}
              <span className="gradient-text">
                Mohammed Azhar
              </span>
            </h1>

            {/* Typewriter */}
            <div className="h-14 flex items-center justify-center lg:justify-start mb-6">
              <span className="text-xl md:text-2xl font-code text-blue-400 font-medium">
                {displayed}
                <span
                  className="ml-0.5 inline-block w-0.5 h-6 bg-blue-400"
                  style={{ opacity: cursorVisible ? 1 : 0 }}
                />
              </span>
            </div>

            <p className="text-muted text-lg leading-relaxed max-w-xl mb-10 mx-auto lg:mx-0">
              Building scalable full-stack applications with{" "}
              <span className="text-blue-400">Java</span> &{" "}
              <span className="text-blue-400">Spring Boot</span> on the backend,
              and <span className="text-blue-400">React</span> on the front.
              ServiceNow CSA Certified. Based in {personal.location}.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
              <a href="#projects" className="btn-primary">
                View My Work
              </a>
              <a href="#contact" className="btn-ghost">
                <Mail size={16} />
                Get In Touch
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="btn-ghost"
                aria-label="Download Resume"
              >
                <Download size={16} />
                Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted hover:text-blue-400 hover:border-blue-500/30 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted hover:text-white hover:border-white/20 transition-all"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted hover:text-blue-400 hover:border-blue-500/30 transition-all"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <div className="flex items-center gap-1.5 text-muted text-sm ml-2">
                <MapPin size={14} />
                <span>Andhra Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* Right: Photo */}
          <div className="relative flex-shrink-0">
            {/* Rotating ring */}
            <div className="absolute inset-[-16px] rounded-full border border-dashed border-blue-500/20 animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-[-32px] rounded-full border border-blue-500/10 animate-[spin_20s_linear_infinite_reverse]" />

            {/* Glow backdrop */}
            <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl scale-110" />

            {/* Image container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-blue-500/30 glow-blue">
              <Image
                src={personal.profileImage}
                alt={personal.name}
                fill
                className="object-cover object-top"
                priority
              />
              {/* Overlay gradient at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg/40 to-transparent" />
            </div>

            {/* Floating badge: CSA */}
            <div className="absolute -bottom-4 -left-6 glass-blue rounded-xl px-4 py-2 text-sm font-semibold text-blue-300 border border-blue-500/20 animate-float shadow-lg">
              <span className="text-xs text-blue-500 block font-code">CERTIFIED</span>
              ServiceNow CSA
            </div>

            {/* Floating badge: CGPA */}
            <div className="absolute -top-4 -right-6 glass rounded-xl px-4 py-2 text-sm font-semibold text-white border border-white/10 animate-float shadow-lg" style={{ animationDelay: "2s" }}>
              <span className="text-xs text-muted block font-code">CGPA</span>
              8.7 / 10
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="flex justify-center mt-20">
          <a href="#about" className="flex flex-col items-center gap-2 text-muted/50 hover:text-muted transition-colors animate-bounce">
            <span className="text-xs font-code tracking-widest uppercase">Scroll</span>
            <ChevronDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
