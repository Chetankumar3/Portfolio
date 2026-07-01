import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Image,
  FileText,
  Activity,
} from "lucide-react";

const PING_LIVE_DEMO = import.meta.env.VITE_PING_LIVE_DEMO;
const PING_GITHUB = import.meta.env.VITE_PING_GITHUB;

// ─── REPLACE with your actual sequence diagram once added to /public ───
const SEQUENCE_DIAGRAM = {
  label: "Microservice Interaction — Sequence Diagram",
  description:
    "Connection Manager (FastAPI WS + gRPC) and Main Service interaction: connect, route, deliver, and failure-recovery flow.",
  src: "/ping/sequence.png", // e.g. "/ping/sequence.png"
  Mermaid: "https://mermaid.ai/d/ac0b53e6-503d-4d91-93e5-8ba48df84fe7",
};

const LOAD_TEST_LINKS = [
  {
    label: "6,000 VUs — k6 Dashboard",
    description: "Phase 3 load test. P95 latency of 198ms, handled flawlessly.",
    href: "http://16.112.64.12/resources/6k_final_report.html",
    icon: Activity,
  },
  {
    label: "8,000 VUs — k6 Dashboard (Stress Test)",
    description: "Phase 3 pushed to breaking point. P95 latency of 11s under queueing delay.",
    href: "http://16.112.64.12/resources/8k_final_report.html",
    icon: Activity,
  },
  {
    label: "Full Load Test & Telemetry Report",
    description: "Handcrafted PDF analysis — bottleneck identification and Nginx/Uvicorn telemetry.",
    href: "http://16.112.64.12/resources/Ping-test%20Analysis.pdf",
    icon: FileText,
  },
];

const TECH_STACK = [
  "Python", "FastAPI", "React 18", "Vite", "Tailwind CSS", "PostgreSQL",
  "asyncpg", "SQLAlchemy", "Google OAuth 2.0", "bcrypt", "JWT", "AWS EC2",
  "Nginx", "GitHub Actions", "pytest-asyncio", "k6", "Go", "gRPC", "Redis",
  "Docker Swarm", "PgBouncer", "WebSockets",
];

const HIGHLIGHTS = [
  "Engineered a real-time messaging system by evolving a single-server monolithic design into a horizontally scalable microservices architecture.",
  "Replaced standard REST endpoints with ultra-fast gRPC communication over persistent TCP connections to eliminate internal microservice network bottlenecks.",
  "Architected a distributed network leveraging a dynamic Nginx load balancer and Redis for active connection manager replica mapping.",
  "Validated system constraints using comprehensive k6 load testing and telemetry analysis across multiple multi-instance deployment phases.",
];

const METRICS = [
  { value: "8,000", label: "concurrent VUs" },
  { value: "11s", label: "P95 @ 8K (stress)" },
  { value: "198ms", label: "P95 @ 6K VUs" },
  { value: "6", label: "cores test setup" },
];

const PHASES = [
  {
    id: "phase1",
    title: "Phase 1: Single Service",
    status: "done",
    summary: "Single FastAPI server monolith, WebSocket messaging, full CI/CD.",
    body: "A single FastAPI server running one worker on an AWS t3.micro instance handles everything — REST APIs, WebSocket connections, and serves as the origin for Nginx to proxy. The connection manager lives inside the same Python process, sharing the GIL. It works, but binds network I/O and CPU-bound logic together, creating limits that surface under load. CI/CD is live from day one: every push to main runs the full integration test suite against a real PostgreSQL instance before deployment.",
  },
  {
    id: "phase2",
    title: "Phase 2: Monolithic → Microservice",
    status: "done",
    summary: "Extracted the Python Connection Manager over gRPC. Completed but not yet deployed.",
    body: "To prepare for high concurrency, the application logic and transport layer were decoupled. The WebSocket Connection Manager was extracted into its own dedicated service, communicating with the Main Service over gRPC instead of HTTP. This lets the Main Service focus purely on database transactions and business logic, while the Connection Manager acts strictly as a router managing the epoll event loop for open WebSockets. On message send, Main Service queries Redis to resolve which Connection Manager worker holds the recipient's socket, enabling targeted delivery without broadcast.",
  },
  {
    id: "phase3",
    title: "Phase 3: Horizontal Scaling",
    status: "done",
    summary: "Scaled across multiple AWS instances with Redis-backed state sync.",
    body: "Once the microservice architecture stabilized, the system scaled out across multiple AWS EC2 nodes behind an Nginx (L7) load balancer. Redis became the central nervous system: when User A on Node 1 messages User B on Node 2, the Main Service queries Redis to find exactly which Connection Manager worker holds B's WebSocket — avoiding any broadcast to every server. gRPC (HTTP/2 + Protobufs) handles all internal chatter, multiplexing thousands of requests over a single persistent TCP connection instead of paying REST's per-request overhead.",
  },
  {
    id: "phase4",
    title: "Phase 4: Go Connection Manager",
    status: "in-progress",
    summary: "Rewriting the Connection Manager in Go for true multi-core, non-blocking I/O.",
    body: "Phase 3 proved horizontal scalability, but Python's asyncio is ultimately GIL-bound with heavy per-connection memory overhead. The Connection Manager is being rewritten entirely in Go. Goroutines replace OS threads at a fraction of the memory cost, a single worker dynamically uses every available CPU core (no GIL), and Go's netpoller interfaces directly with Linux epoll — one reader thread can manage thousands of active sockets, cutting context-switch overhead dramatically.",
  },
  {
    id: "phase5",
    title: "Phase 5: Perfection & Features",
    status: "planned",
    summary: "Feature completeness once the Go-powered architecture lands.",
    body: "With a horizontally scalable, non-blocking Go architecture in place, the system gains the headroom for high-frequency state updates: real-time read/delivery receipts, live presence (online/offline/typing synced via Redis), and OS-level push notifications for Android and desktop.",
  },
];

const STATUS_STYLES = {
  done: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "in-progress": "bg-amber-500/10 text-amber-400 border-amber-500/20",
  planned: "bg-slate-700/30 text-slate-500 border-slate-700/40",
};

const STATUS_LABEL = {
  done: "Shipped",
  "in-progress": "In Progress",
  planned: "Planned",
};

function PhaseAccordion() {
  const [openId, setOpenId] = useState("phase3");

  return (
    <div className="space-y-3">
      {PHASES.map((phase) => {
        const isOpen = openId === phase.id;
        return (
          <div
            key={phase.id}
            className="bg-slate-900/50 border border-slate-800/60 rounded-xl overflow-hidden transition-colors hover:border-slate-700/70"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : phase.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ChevronDown
                  size={15}
                  className={`text-slate-500 flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-slate-200">{phase.title}</h3>
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${STATUS_STYLES[phase.status]}`}
                    >
                      {STATUS_LABEL[phase.status]}
                    </span>
                  </div>
                  {!isOpen && (
                    <p className="text-xs text-slate-500 mt-1 truncate">{phase.summary}</p>
                  )}
                </div>
              </div>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pl-[2.1rem]">
                <p className="text-sm text-slate-400 leading-relaxed">{phase.body}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function DiagramCard() {
  return (
    <div className="bg-slate-900/60 border border-slate-800/50 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-800/50 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-200">{SEQUENCE_DIAGRAM.label}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{SEQUENCE_DIAGRAM.description}</p>
        </div>
        {SEQUENCE_DIAGRAM.Mermaid && (
          <a
            href={SEQUENCE_DIAGRAM.Mermaid}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200 text-xs font-mono transition-colors flex-shrink-0"
          >
            <ExternalLink size={11} />
            Mermaid
          </a>
        )}
      </div>
      {SEQUENCE_DIAGRAM.src ? (
        <img
          src={SEQUENCE_DIAGRAM.src}
          alt={SEQUENCE_DIAGRAM.label}
          className="w-full object-contain bg-slate-950/40"
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-56 text-slate-700 gap-3">
          <Image size={32} className="opacity-30" />
          <div className="text-center">
            <p className="font-mono text-xs">Image coming soon</p>
            <p className="font-mono text-xs text-slate-800 mt-1">
              Set <code className="text-cyan-500/50">src</code> in PingPage.jsx
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PingPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="border-b border-slate-800/60 bg-slate-900/30 px-6 py-6">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors font-mono text-xs mb-6"
          >
            <ArrowLeft size={13} /> back to portfolio
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-xs text-blue-400/70 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
                  Distributed Messaging
                </span>
                <span className="font-mono text-xs text-slate-600">Real-Time · Horizontally Scaled</span>
              </div>
              <h1 className="text-4xl font-bold text-slate-100">Ping</h1>
              <p className="text-slate-500 mt-2 max-w-xl text-sm leading-relaxed">
                A production-ready real-time chat application, built phase by phase to
                understand what happens when systems need to scale — a deliberate
                exercise in high-level system design and concurrency.
              </p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              {PING_LIVE_DEMO && (
                <a
                  href={PING_LIVE_DEMO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 hover:bg-blue-500/25 text-sm font-medium transition-all"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
              {PING_GITHUB && (
                <a
                  href={PING_GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-300 hover:text-white text-sm font-medium transition-all"
                >
                  <Github size={14} /> GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-14">
        {/* Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {METRICS.map((m) => (
            <div key={m.label} className="bg-slate-900/60 border border-blue-500/15 rounded-xl px-5 py-4 text-center">
              <div className="font-mono text-2xl font-bold text-blue-400">{m.value}</div>
              <div className="font-mono text-xs text-slate-600 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Sequence diagram */}
        <div>
          <span className="font-mono text-xs text-blue-400/70 tracking-widest uppercase">Architecture</span>
          <h2 className="mt-1 text-xl font-bold text-slate-100 mb-5">Microservice Interaction</h2>
          <DiagramCard />
        </div>

        {/* Load testing */}
        <div>
          <span className="font-mono text-xs text-blue-400/70 tracking-widest uppercase">Load Testing</span>
          <h2 className="mt-1 text-xl font-bold text-slate-100 mb-2">
            Concurrency & Bottleneck Analysis
          </h2>
          <p className="text-sm text-slate-500 mb-5 max-w-2xl leading-relaxed">
            Stress-tested on a strictly limited 6-cores (5 cores for Backend, 1 core for k6 Load generation) GCP environment running Docker Swarm.
            Telemetry and Nginx logs traced the 8K-VU slowdown to the Python Uvicorn queue
            overflowing — network and database buffers (PgBouncer) were fine.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {LOAD_TEST_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 p-5 rounded-xl bg-slate-900/50 border border-slate-800/60 hover:border-blue-500/30 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <link.icon size={15} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition-colors leading-snug">
                    {link.label}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{link.description}</p>
                </div>
                <span className="flex items-center gap-1 text-xs font-mono text-slate-600 group-hover:text-blue-400/70 transition-colors mt-auto pt-1">
                  Open <ExternalLink size={10} />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Phases */}
        <div>
          <span className="font-mono text-xs text-blue-400/70 tracking-widest uppercase">Roadmap</span>
          <h2 className="mt-1 text-xl font-bold text-slate-100 mb-5">Architecture Phases</h2>
          <PhaseAccordion />
        </div>

        {/* Highlights */}
        <div>
          <span className="font-mono text-xs text-blue-400/70 tracking-widest uppercase">Engineering</span>
          <h2 className="mt-1 text-xl font-bold text-slate-100 mb-5">What was built</h2>
          <div className="space-y-3">
            {HIGHLIGHTS.map((h, i) => (
              <div key={i} className="flex items-start gap-3 bg-slate-900/40 border border-slate-800/40 rounded-xl px-5 py-4">
                <ChevronRight size={14} className="text-blue-400/60 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-400 leading-relaxed">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div>
          <span className="font-mono text-xs text-blue-400/70 tracking-widest uppercase">Stack</span>
          <h2 className="mt-1 text-xl font-bold text-slate-100 mb-5">Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800/60 text-slate-400 hover:border-blue-500/30 hover:text-slate-300 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}