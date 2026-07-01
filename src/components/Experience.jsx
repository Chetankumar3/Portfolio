import React from "react";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";

const HIGHLIGHTS = [
  "Reduced processing delays from days to hours; enhanced analytics delivered a 20–30% reduction in reported incidents.",
  "Developed a secure multi-portal system with user application tracking and stage-wise approvals backed by detailed official analytics.",
  "Enforced strict platform security by implementing a comprehensive 6-tier Role-Based Access Control (RBAC) architecture across all portals.",
];

const TAGS = ["RBAC", "Full-Stack", "Multi-Portal", "FastAPI", "PostgreSQL", "React", "Government Scale"];

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="font-mono text-xs text-cyan-500/80 tracking-widest uppercase">
            $ cat experience.log
          </span>
          <h2 className="mt-2 text-3xl font-bold text-slate-100">Work Experience</h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent hidden md:block" />
          <div className="md:pl-8">
            <div className="group bg-slate-900/50 border border-slate-800/60 rounded-2xl p-8 hover:border-slate-700/80 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/15 transition-colors">
                    <Briefcase size={18} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100 leading-snug">
                      Project Intern · Full-Stack Developer
                    </h3>
                    <p className="text-sm font-medium text-cyan-400 mt-0.5">
                      Forest Assistance Platform
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Govt. of Chhattisgarh
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
                    <Calendar size={11} />
                    Jan 2025 – Aug 2025
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-600">
                    <MapPin size={11} />
                    Remote
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-800/60 mb-6" />

              <ul className="space-y-3">
                {HIGHLIGHTS.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <ChevronRight size={14} className="text-cyan-500/60 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-slate-400 leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-6">
                {TAGS.map((tag) => (
                  <span key={tag} className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/50 text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}