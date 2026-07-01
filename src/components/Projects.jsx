import { Link } from "react-router-dom";
import { ExternalLink, Github, Play, ChevronRight, ArrowUpRight } from "lucide-react";

const PING_LIVE_DEMO = import.meta.env.VITE_PING_LIVE_DEMO;
const MAATI_LIVE_DEMO = import.meta.env.VITE_MAATI_LIVE_DEMO;
const MAATI_GITHUB = import.meta.env.VITE_MAATI_GITHUB;
const ALLOCATION_GITHUB = import.meta.env.VITE_ALLOCATION_GITHUB;

const PROJECTS = [
  {
    id: "tradeforces",
    title: "Tradeforces",
    subtitle: "High-Frequency Trading Platform",
    accent: "cyan",
    detailPage: "/projects/tradeforces",
    tags: ["Python", "Go", "Kata Containers", "QEMU Hypervisor", "Kubernetes (k3s)", "Terraform (IaC)", "Redpanda", "GCP Pub/Sub", "GCP Cloud Build"],
    highlights: [
      "8-microservice evaluation platform, hardware-isolated microVMs in 200-300ms.",
      "Microsecond-precision Go Telemetry Gateway — 7-goroutine pipeline, zero-allocation.",
      "100,000+ orders/second through a Redpanda + GCP Pub/Sub event pipeline.",
    ],
  },
  {
    id: "ping",
    title: "Ping",
    subtitle: "Distributed Real-Time Messaging",
    accent: "blue",
    detailPage: "/projects/ping",
    tags: ["Python", "Terraform (IaC)", "gRPC", "Nginx", "Redis", "k6", "Docker Swarm"],
    highlights: [
      "Evolved monolith into a gRPC microservices architecture across phases.",
      "Horizontal scaling via dynamic Nginx load balancer and Redis state sync.",
      "8,000 concurrent users, P95 latency of 198ms at 6,000 VUs (5-vCPU setup).",
    ],
  },
  {
    id: "maati",
    title: "Maati",
    subtitle: "Village Relocation Management System",
    accent: "emerald",
    links: [
      { label: "Live Demo", href: MAATI_LIVE_DEMO, icon: ExternalLink, variant: "primary" },
      { label: "GitHub", href: MAATI_GITHUB, icon: Github, variant: "secondary" },
    ],
    tags: ["Flask", "MongoDB", "OpenCV", "AI/LLM"],
    highlights: [
      "CV-based stage detection inside a rigorous 4-step verification pipeline.",
      "AI chatbot with a MongoDB-backed prompt cache for zero-recomputation responses.",
      "LLM-generated queries routed through a validator layer for role-based authorization.",
    ],
  },
  {
    id: "allocation",
    title: "Allocation Engine",
    subtitle: "State-Quota Counselling Logic",
    accent: "amber",
    links: [
      { label: "GitHub", href: ALLOCATION_GITHUB, icon: Github, variant: "secondary" },
    ],
    tags: ["C++", "Multi-Pass", "Reservation Logic"],
    highlights: [
      "Custom seat-allotment engine for multi-level vertical/horizontal quota logic.",
      "Multi-pass scanning re-allocates seats across vacancy conversions and evictions.",
      "Processed 5,000+ real applicants — 80% less manual admin work, zero errors.",
    ],
  },
];

const ACCENT_MAP = {
  cyan: {
    border: "border-cyan-500/20",
    hoverBorder: "hover:border-cyan-500/40",
    badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    bullet: "text-cyan-500/60",
    glow: "hover:shadow-cyan-500/5",
    primaryBtn: "bg-cyan-500/15 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/25 hover:border-cyan-500/50",
  },
  blue: {
    border: "border-blue-500/20",
    hoverBorder: "hover:border-blue-500/40",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    bullet: "text-blue-500/60",
    glow: "hover:shadow-blue-500/5",
    primaryBtn: "bg-blue-500/15 border-blue-500/30 text-blue-400 hover:bg-blue-500/25 hover:border-blue-500/50",
  },
  emerald: {
    border: "border-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/40",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    bullet: "text-emerald-500/60",
    glow: "hover:shadow-emerald-500/5",
    primaryBtn: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 hover:border-emerald-500/50",
  },
  amber: {
    border: "border-amber-500/20",
    hoverBorder: "hover:border-amber-500/40",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    bullet: "text-amber-500/50",
    glow: "hover:shadow-amber-500/5",
    primaryBtn: "bg-amber-500/15 border-amber-500/30 text-amber-400 hover:bg-amber-500/25 hover:border-amber-500/50",
  },
};

function ProjectCard({ project }) {
  const a = ACCENT_MAP[project.accent];
  return (
    <div
      className={`group flex flex-col bg-slate-900/50 border ${a.border} ${a.hoverBorder} rounded-2xl p-6 transition-all duration-300 hover:shadow-xl ${a.glow} hover:-translate-y-0.5`}
    >
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-100">{project.title}</h3>
          <p className={`font-mono text-xs mt-0.5 ${a.badge.split(" ").find((c) => c.startsWith("text-"))}`}>
            {project.subtitle}
          </p>
        </div>
        {project.detailPage && (
          <Link
            to={project.detailPage}
            className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800/60 border border-slate-700/50 flex items-center justify-center text-slate-500 hover:text-slate-200 hover:border-slate-600 transition-all"
            aria-label={`View ${project.title} details`}
          >
            <ArrowUpRight size={14} />
          </Link>
        )}
      </div>

      {/* Highlights */}
      <ul className="space-y-2.5 mb-5 flex-1">
        {project.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2">
            <ChevronRight size={13} className={`${a.bullet} mt-0.5 flex-shrink-0`} />
            <span className="text-xs text-slate-400 leading-relaxed">{h}</span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span key={tag} className={`font-mono text-xs px-2 py-0.5 rounded border ${a.badge} border-opacity-40`}>
            {tag}
          </span>
        ))}
      </div>

      {/* Links / CTA */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/50">
        {project.detailPage ? (
          <Link
            to={project.detailPage}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-all ${a.primaryBtn}`}
          >
            View Project <ArrowUpRight size={13} />
          </Link>
        ) : (
          project.links.map((link) =>
            link.href ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-all ${
                  link.variant === "primary"
                    ? a.primaryBtn
                    : "bg-slate-800/60 border-slate-700/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800 hover:border-slate-600"
                }`}
              >
                <link.icon size={13} />
                {link.label}
              </a>
            ) : null
          )
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-12">
          <span className="font-mono text-xs text-cyan-500/80 tracking-widest uppercase">
            $ ls -la ./projects
          </span>
          <h2 className="mt-2 text-3xl font-bold text-slate-100">Major Projects</h2>
          <p className="mt-2 text-sm text-slate-500 max-w-2xl">
            Systems and infrastructure projects spanning distributed messaging,
            high-frequency trading, and government-scale platforms.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}