import { Cloud, Server, GitBranch, Network, ChevronRight } from "lucide-react";

const DEVOPS_SECTIONS = [
  {
    icon: Cloud,
    label: "Cloud & Infrastructure",
    color: "cyan",
    items: [
      "I started my cloud journey with simple Docker deployments on AWS EC2. Over time, I extended this to Docker Swarm. I then switched to GCP to leverage more credits and overcome the 'maximum 1 core per instance' limit of the AWS Free Tier.",
      "While building the Ping project, I utilized the higher per-instance limits in GCP to conduct load testing on vertically and horizontally scaled applications using Docker Swarm.",
      "For the Tradeforces project, I migrated to Kubernetes (K3s) and utilized GCP Artifact Registry, Cloud Build, Pub/Sub, MemoryStore, Cloud SQL, hardware-virtualization-enabled compute engines, and Redpanda Cloud."
    ],
  },
  {
    icon: Server,
    label: "Resource Optimization",
    color: "blue",
    items: [
      "To optimize infrastructure costs, I used day-only environments. I turned on the entire infrastructure with a single command, pipelined config uploads to GCS, and used startup scripts to pull configurations and YAML files to boot the Docker Swarm cluster. This allowed me to turn the infrastructure on in the morning and off at night effortlessly.",
      "Utilized PgBouncer for database connection pooling to prevent backend Python worker exhaustion under high-concurrency loads.",
      "Implemented intelligent pull-based backpressure architectures in the Tradeforces project to prevent resource deadlocks."
    ],
  },
  {
    icon: Network,
    label: "Networking & Comms",
    color: "amber",
    items: [
      "Replaced HTTP overhead with raw TCP sockets and FIX protocol byte-streams for sub-microsecond data transmission. Configured TCP to disable nagle's algorithm to reduce latency and improve throughput in HFT environments.",
      "Implemented dynamic Nginx load balancing alongside Redis to synchronize WebSocket state across horizontally scaled messaging nodes.",
      "Employed gRPC over Protobufs on persistent TCP connections to eliminate internal microservice communication latency.",
    ],
  },
  {
    icon: GitBranch,
    label: "CI/CD Pipelines",
    color: "emerald",
    items: [
      "Established a complete CI/CD pipeline for the Ping project using GitHub Actions and shell scripts to test and deploy the application to AWS via GitHub Secrets and SSH."
    ],
  },
];

const COLOR_MAP = {
  cyan: {
    ring: "border-cyan-500/20 hover:border-cyan-500/35",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    iconText: "text-cyan-400",
    bullet: "text-cyan-500/50",
    tagline: "text-cyan-400/60",
  },
  blue: {
    ring: "border-blue-500/20 hover:border-blue-500/35",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    iconText: "text-blue-400",
    bullet: "text-blue-500/50",
    tagline: "text-blue-400/60",
  },
  emerald: {
    ring: "border-emerald-500/20 hover:border-emerald-500/35",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    iconText: "text-emerald-400",
    bullet: "text-emerald-500/50",
    tagline: "text-emerald-400/60",
  },
  amber: {
    ring: "border-amber-500/20 hover:border-amber-500/35",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    iconText: "text-amber-400",
    bullet: "text-amber-500/50",
    tagline: "text-amber-400/60",
  },
};

const TECH_TAGS = [
  "AWS", "GCP", "Docker Swarm", "Kubernetes (K3s)", "Terraform",
  "Google Cloud Build", "GitHub Actions", "Nginx", "PgBouncer", "Redis",
  "Kata Containers", "QEMU", "Redpanda", "TCP", "FIX Protocol",
];

export default function DevOps() {
  return (
    <section id="devops" className="py-24 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-12">
          <span className="font-mono text-xs text-cyan-500/80 tracking-widest uppercase">
            $ systemctl status infra
          </span>
          <h2 className="mt-2 text-3xl font-bold text-slate-100">
            DevOps & Infrastructure
          </h2>
          <p className="mt-2 text-sm text-slate-500 max-w-2xl">
            End-to-end ownership of cloud infrastructure, automated pipelines, and
            production-grade networking.
          </p>
        </div>

        {/* Tech tags row */}
        <div className="flex flex-wrap gap-2 mb-10">
          {TECH_TAGS.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800/60 text-slate-500 hover:text-slate-300 hover:border-slate-700 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DEVOPS_SECTIONS.map((section) => {
            const c = COLOR_MAP[section.color];
            return (
              <div
                key={section.label}
                className={`group bg-slate-900/50 border ${c.ring} rounded-2xl p-6 transition-all duration-300 hover:bg-slate-900/70`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-9 h-9 rounded-lg ${c.iconBg} border flex items-center justify-center flex-shrink-0`}
                  >
                    <section.icon size={17} className={c.iconText} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200">
                    {section.label}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ChevronRight size={12} className={`${c.bullet} mt-0.5 flex-shrink-0`} />
                      <span className="text-xs text-slate-400 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}