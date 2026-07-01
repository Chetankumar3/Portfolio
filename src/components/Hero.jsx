import React, { useState, useEffect } from "react";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

const GITHUB_URL = import.meta.env.VITE_GITHUB_URL;
const LINKEDIN_URL = import.meta.env.VITE_LINKEDIN_URL;
const EMAIL_ADDRESS = import.meta.env.VITE_EMAIL_ADDRESS;

const TYPED_LINES = [
  "distributed systems engineer",
  "HFT platform architect",
  "extreme throughput APIs",
  "scalable infrastructure builder",
];

function TypewriterLine() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((b) => !b), 530);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    const current = TYPED_LINES[lineIdx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 60);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setLineIdx((l) => (l + 1) % TYPED_LINES.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, lineIdx]);

  return (
    <span className="text-cyan-400 font-mono">
      {TYPED_LINES[lineIdx].slice(0, charIdx)}
      <span
        className={`inline-block w-0.5 h-5 bg-cyan-400 ml-0.5 align-middle transition-opacity duration-100 ${
          blink ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}

const STATS = [
  { label: "orders / second", value: "100K+" },
  { label: "µs precision", value: "< 1" },
  { label: "concurrent users", value: "8K" },
  { label: "p95 latency", value: "198ms" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-amber-500/70" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
          </div>
          <span className="font-mono text-xs text-slate-600 bg-slate-900/60 px-3 py-1 rounded border border-slate-800/60">
            ~/portfolio — bash
          </span>
        </div>

        <div className="mb-4">
          <span className="font-mono text-sm text-slate-600 tracking-widest uppercase">
            $ whoami
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-100 tracking-tight leading-none mb-4">
          Chetankumar
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            S Majjagi
          </span>
        </h1>

        <div className="mt-6 mb-5 font-mono text-lg sm:text-xl text-slate-400 flex flex-wrap items-center gap-2">
          <span className="text-slate-600">Backend Developer</span>
          <span className="text-slate-700">/</span>
          <TypewriterLine />
        </div>

        <p className="max-w-2xl text-sm text-slate-500 leading-relaxed mb-10">
          Specializing in distributed architectures, zero-allocation hot paths, and
          cloud infrastructure capable of extreme throughput. Deep competitive
          programming foundation — top 0.8% globally on LeetCode, Expert on Codeforces.
        </p>

        <div className="flex flex-wrap gap-3 mb-16">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:text-white hover:border-slate-600 hover:bg-slate-800 transition-all text-sm font-medium group"
          >
            <Github size={16} className="group-hover:scale-110 transition-transform" />
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:text-white hover:border-slate-600 hover:bg-slate-800 transition-all text-sm font-medium group"
          >
            <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
            LinkedIn
          </a>
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all text-sm font-medium group"
          >
            <Mail size={16} className="group-hover:scale-110 transition-transform" />
            {EMAIL_ADDRESS}
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="bg-slate-900/60 border border-slate-800/60 rounded-xl px-5 py-4 hover:border-cyan-500/30 transition-colors group"
            >
              <div className="font-mono text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                {s.value}
              </div>
              <div className="font-mono text-xs text-slate-600 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#experience"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-700 hover:text-cyan-500 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={20} />
      </a>
    </section>
  );
}