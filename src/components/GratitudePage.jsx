import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Heart } from "lucide-react";

const RESOURCES = [
  {
    name: "TLE Eliminators — CP31 Sheet",
    note: "The structured problem sheet that built my competitive programming foundation, problem by problem.",
    href: "https://www.tle-eliminators.com/cp-sheet",
  },
  {
    name: "Concept & Coding by Shrayansh — System Design",
    note: "Where high-level system design clicked: scaling, trade-offs, and how real systems are actually built.",
    href: "https://www.youtube.com/@ConceptAndCodingByShrayansh",
  },
  {
    name: "Akshay Saini — Namaste JavaScript",
    note: "The deepest dive into how JavaScript actually works under the hood — closures, event loop, all of it.",
    href: "https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP",
  },
  {
    name: "TechWorld with Nana — Docker & Kubernetes",
    note: "Made DevOps approachable — Docker, Kubernetes, and the broader CI/CD mindset.",
    href: "https://www.youtube.com/@TechWorldwithNana/playlists",
  },
  {
    name: "Aditya Verma — DP & CP",
    note: "Turned dynamic programming from intimidating to intuitive, pattern by pattern.",
    href: "https://www.youtube.com/channel/UC5WO7o71wvxMxEtLRkPhiQQ",
  },
  {
    name: "Some grateful Seniors who introduced us to the world of competitive programming early on",
  },
];

export default function GratitudePage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="border-b border-slate-800/60 bg-slate-900/30 px-6 py-6">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-mono text-xs mb-6"
          >
            <ArrowLeft size={13} /> back to portfolio
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
              <Heart size={16} className="text-rose-400" />
            </div>
            <span className="font-mono text-xs text-rose-400/70 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-full">
              Gratitude
            </span>
          </div>
          <h1 className="text-4xl font-bold text-slate-100">Some People to Thank</h1>
          <p className="text-slate-500 mt-3 max-w-xl text-sm leading-relaxed">
            Here are a few of the resources or people who shaped how
            I think about systems, code, and problem-solving — there are many more I
            can't possibly list, but these stuck.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="space-y-4">
          {RESOURCES.map((r) => (
            <a
              key={r.name}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 p-5 rounded-xl bg-slate-900/50 border border-slate-800/60 hover:border-cyan-500/30 transition-all"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">
                  {r.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{r.note}</p>
              </div>

              {r.href && (
                <ExternalLink
                  size={14}
                  className="text-slate-700 group-hover:text-cyan-400/70 transition-colors flex-shrink-0 mt-1"
                />
              )}
            </a>
          ))}
        </div>

        {/* Closing note */}
        <div className="mt-10 p-6 rounded-xl bg-slate-900/30 border border-dashed border-slate-800/60 text-center">
          <p className="text-sm text-slate-500">
            And thank you, Gemini, Copilot, Claude, and others{" "}
            <span className="text-slate-600">😂😂</span>
          </p>
        </div>
      </div>
    </div>
  );
}