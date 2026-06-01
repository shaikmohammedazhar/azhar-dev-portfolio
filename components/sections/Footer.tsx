"use client";

import { personal } from "@/data/portfolio";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center font-bold text-white text-xs font-code">
              A
            </div>
            <span className="font-semibold text-white text-sm">
              <span className="text-primary">Azhar</span>.dev
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-3">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted hover:text-blue-400 transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted hover:text-white transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted hover:text-blue-400 transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-muted text-xs flex items-center gap-1.5">
            © {currentYear} Shaik Mohammed Azhar. Built with{" "}
            <Heart size={11} className="text-blue-400" fill="currentColor" /> using Next.js & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}
