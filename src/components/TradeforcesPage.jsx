import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Github, Play, ExternalLink, ChevronRight, Image } from "lucide-react";

const TRADEFORCES_VIDEO = import.meta.env.VITE_TRADEFORCES_VIDEO;
const TRADEFORCES_GITHUB = import.meta.env.VITE_TRADEFORCES_GITHUB;

// ─── REPLACE THESE with your actual image paths once you add them to /public ───
// e.g. put images in /public/tradeforces/ and reference as "/tradeforces/arch.png"
const IMAGES = [
  {
    id: "arch",
    label: "Bird's Eye View of Architecture",
    description: "Full system overview — all 8 microservices, GCP infrastructure, and data flow.",
    src: "/tradeforces/arch.png", // replace with: "/tradeforces/arch.png"
    excalidraw: "https://excalidraw.com/#room=b8ebf73a0c74ccbe6d63,snX8n1IqTTxGzJqEyxWntg", // replace with your excalidraw share link
  },
  {
    id: "sequence",
    label: "Sequence Diagram",
    description: "User interaction flow and inter-service communication across the evaluation pipeline.",
    src: "/tradeforces/sequence.png", // replace with: "/tradeforces/sequence.png"
    excalidraw: "https://excalidraw.com/#room=b8ebf73a0c74ccbe6d63,snX8n1IqTTxGzJqEyxWntg",
  },
  {
    id: "telemetry",
    label: "Go Telemetry Gateway",
    description: "7-goroutine pipeline runtime interactions — goroutine lifecycle, channel flow, and FIX order dispatch.",
    src: "/tradeforces/telemetry.png", // replace with: "/tradeforces/telemetry.png"
    excalidraw: "https://excalidraw.com/#room=b8ebf73a0c74ccbe6d63,snX8n1IqTTxGzJqEyxWntg",
  },
];

const TECH_STACK = [
  "Go", "Python", "FastAPI", "React 18", "TypeScript", "TanStack Query",
  "Tailwind CSS", "PostgreSQL", "SQLAlchemy", "Google Compute Engine",
  "GCP Pub/Sub", "Google Cloud Build", "Google Cloud Storage",
  "Artifact Registry", "Google Cloud SQL", "Kubernetes", "k3s",
  "Kata Containers", "QEMU", "Docker", "Redpanda", "QEMU hypervisor", "Terraform",
];

const HIGHLIGHTS = [
  "Engineered an 8-microservice evaluation platform utilizing Kata Containers and QEMU Hypervisor to provision hardware-isolated sandboxes with only 200–300ms overhead.",
  "Architected a high-throughput event pipeline leveraging Redpanda and GCP Pub/Sub for strict order serialization and dynamic backpressure management.",
  "Automated runtime image compilation via Google Cloud Build and dynamic K3s pod generation with strict pod affinity mapping.",
  "Developed a 7-goroutine pipeline in Go to dispatch raw FIX protocol orders over persistent TCP connections for zero-allocation execution.",
];

const METRICS = [
  { value: "100K+", label: "orders / second" },
  { value: "< 1µs", label: "latency precision" },
  { value: "200–300ms", label: "microVM boot overhead" },
  { value: "8", label: "microservices" },
];

function ImagePlaceholder({ image }) {
  return (
    <div className="bg-slate-900/60 border border-slate-800/50 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-800/50 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-200">{image.label}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{image.description}</p>
        </div>
        {image.excalidraw && (
          <a
            href={image.excalidraw}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200 text-xs font-mono transition-colors flex-shrink-0 ml-4"
          >
            <ExternalLink size={11} />
            Excalidraw
          </a>
        )}
      </div>
      {image.src ? (
        <img
          src={image.src}
          alt={image.label}
          className="w-full object-contain bg-slate-950/40"
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-56 text-slate-700 gap-3">
          <Image size={32} className="opacity-30" />
          <div className="text-center">
            <p className="font-mono text-xs">Image coming soon</p>
            <p className="font-mono text-xs text-slate-800 mt-1">
              Set <code className="text-cyan-500/50">src</code> in TradeforcesPage.jsx
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TradeforcesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="border-b border-slate-800/60 bg-slate-900/30 px-6 py-6">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-mono text-xs mb-6"
          >
            <ArrowLeft size={13} /> back to portfolio
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-xs text-cyan-500/70 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                  HFT Platform
                </span>
                <span className="font-mono text-xs text-slate-600">Cloud-Native · Evaluation System</span>
              </div>
              <h1 className="text-4xl font-bold text-slate-100">Tradeforces</h1>
              <p className="text-slate-500 mt-2 max-w-xl text-sm leading-relaxed">
                A cloud-native, high-throughput evaluation system for testing and benchmarking
                algorithmic trading submissions inside hardware-isolated microVMs.
              </p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              {TRADEFORCES_VIDEO && (
                <a
                  href={TRADEFORCES_VIDEO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/25 text-sm font-medium transition-all"
                >
                  <Play size={14} /> Demo Video
                </a>
              )}
              {TRADEFORCES_GITHUB && (
                <a
                  href={TRADEFORCES_GITHUB}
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
            <div key={m.label} className="bg-slate-900/60 border border-cyan-500/15 rounded-xl px-5 py-4 text-center">
              <div className="font-mono text-2xl font-bold text-cyan-400">{m.value}</div>
              <div className="font-mono text-xs text-slate-600 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Architecture diagrams */}
        <div>
          <div className="mb-6">
            <span className="font-mono text-xs text-cyan-500/70 tracking-widest uppercase">Architecture</span>
            <h2 className="mt-1 text-xl font-bold text-slate-100">System Diagrams</h2>
            <p className="text-xs text-slate-600 mt-1 font-mono">
              Replace <code className="text-cyan-500/60">src: null</code> in TradeforcesPage.jsx with your image paths once uploaded to /public
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5">
            {IMAGES.map((img) => (
              <ImagePlaceholder key={img.id} image={img} />
            ))}
          </div>
        </div>

        {/* Key engineering highlights */}
        <div>
          <span className="font-mono text-xs text-cyan-500/70 tracking-widest uppercase">Engineering</span>
          <h2 className="mt-1 text-xl font-bold text-slate-100 mb-5">What was built</h2>
          <div className="space-y-3">
            {HIGHLIGHTS.map((h, i) => (
              <div key={i} className="flex items-start gap-3 bg-slate-900/40 border border-slate-800/40 rounded-xl px-5 py-4">
                <ChevronRight size={14} className="text-cyan-500/60 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-400 leading-relaxed">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div>
          <span className="font-mono text-xs text-cyan-500/70 tracking-widest uppercase">Stack</span>
          <h2 className="mt-1 text-xl font-bold text-slate-100 mb-5">Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((t) => (
              <span key={t} className="font-mono text-xs px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800/60 text-slate-400 hover:border-cyan-500/30 hover:text-slate-300 transition-colors">
                {t}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}