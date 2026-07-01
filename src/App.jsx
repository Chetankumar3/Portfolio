import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import DevOps from "./components/DevOps";
import CompetitiveProgramming from "./components/CompetitiveProgramming";
import ResumePage from "./components/ResumePage";
import TradeforcesPage from "./components/TradeforcesPage";
import PingPage from "./components/PingPage";
import GratitudePage from "./components/GratitudePage";
import { Menu, X, Terminal, Heart } from "lucide-react";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "DevOps", href: "#devops" },
  { label: "CP", href: "#cp" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "/resume" },
  { label: "Gratitude", href: "/gratitude" },
];

function scrollToHash(hash) {
  if (!hash) {
    return;
  }

  const element = document.getElementById(hash.replace(/^#/, ""));
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function getSectionLinkTo(href) {
  return {
    pathname: "/",
    hash: href,
  };
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isSubPage = location.pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const frame = window.requestAnimationFrame(() => scrollToHash(location.hash));
      return () => window.cancelAnimationFrame(frame);
    }

    return undefined;
  }, [location.pathname, location.hash]);

  const isActive = (href) => location.pathname === href;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isSubPage
          ? "bg-[#0a0f1e]/95 backdrop-blur-md border-b border-slate-800/60 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center group-hover:bg-cyan-500/30 transition-colors">
            <Terminal size={14} className="text-cyan-400" />
          </div>
          <span className="font-mono text-sm font-semibold text-slate-200 tracking-tight">
            csm<span className="text-cyan-400">.</span>dev
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) =>
            link.href.startsWith("#") ? (
              <Link
                key={link.label}
                to={getSectionLinkTo(link.href)}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors rounded-md hover:bg-slate-800/50 font-mono"
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-md font-mono flex items-center gap-1.5 ${
                  isActive(link.href)
                    ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/30"
                    : "text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50"
                }`}
              >
                {link.label === "Gratitude" && <Heart size={12} />}
                {link.label}
              </Link>
            )
          )}
        </div>

        <button
          className="md:hidden text-slate-400 hover:text-cyan-400 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0d1424]/98 backdrop-blur-md border-b border-slate-800/60 px-6 pb-4">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) =>
              link.href.startsWith("#") ? (
                <Link
                  key={link.label}
                  to={getSectionLinkTo(link.href)}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors font-mono border-b border-slate-800/40 last:border-0"
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors font-mono border-b border-slate-800/40 last:border-0"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <DevOps />
      <CompetitiveProgramming />
      <Experience />
      <footer className="border-t border-slate-800/60 py-10 text-center">
        <p className="font-mono text-xs text-slate-600">
          <span className="text-cyan-500/60">~/</span> chetankumar s majjagi{" "}
          <span className="text-slate-700 mx-2">·</span> systems software engineer
        </p>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0f1e] text-slate-300">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/projects/tradeforces" element={<TradeforcesPage />} />
          <Route path="/projects/ping" element={<PingPage />} />
          <Route path="/gratitude" element={<GratitudePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}