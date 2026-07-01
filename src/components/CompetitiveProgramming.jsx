import { Trophy, Star, Zap, Award } from "lucide-react";

const PLATFORMS = [
  {
    name: "Codeforces",
    rating: "1601",
    rank: "Expert",
    stat: null,
    color: "blue",
    icon: Zap,
    badge: "Expert",
    link: "https://codeforces.com/profile/Chetan_21",
  },
  {
    name: "LeetCode",
    rating: "2228",
    rank: "Guardian",
    stat: "Top 0.8% globally",
    color: "amber",
    icon: Trophy,
    badge: "Guardian",
    link: "https://leetcode.com/u/NotChetan_21/",
  },
  {
    name: "CodeChef",
    rating: "1829",
    rank: "4★",
    stat: "Top 2% globally",
    color: "emerald",
    icon: Star,
    badge: "4-Star",
    link: "https://codechef.com/users/not_chetan_21",
  },
];

const ACHIEVEMENTS = [
  {
    event: "ICPC 2025 Asia West",
    result: "Rank 100 / 320",
    detail: "Amritapuri Regionalist",
    color: "cyan",
  },
  {
    event: "Codefest IICPC Regionalist",
    result: "Rank 168 / 200",
    detail: "203/17,000 in Round 1 → 168/200 in Round 2",
    color: "blue",
  },
  {
    event: "IIT Ropar COD-COM",
    result: "11th Place",
    detail: "Onsite",
    color: "amber",
  },
];

const PLATFORM_COLORS = {
  blue: {
    card: "border-blue-500/20 hover:border-blue-500/40",
    rating: "text-blue-400",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    icon: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    bar: "bg-blue-500/30",
    fill: "bg-blue-400",
  },
  amber: {
    card: "border-amber-500/20 hover:border-amber-500/40",
    rating: "text-amber-400",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    icon: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    bar: "bg-amber-500/30",
    fill: "bg-amber-400",
  },
  emerald: {
    card: "border-emerald-500/20 hover:border-emerald-500/40",
    rating: "text-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    icon: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    bar: "bg-emerald-500/30",
    fill: "bg-emerald-400",
  },
};

// Normalize ratings to % of 2500 max
const MAX_RATING = 2500;

const ACHIEVEMENT_COLORS = {
  cyan: { badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20", dot: "bg-cyan-400" },
  blue: { badge: "bg-blue-500/10 text-blue-400 border-blue-500/20", dot: "bg-blue-400" },
  amber: { badge: "bg-amber-500/10 text-amber-400 border-amber-500/20", dot: "bg-amber-400" },
};

export default function CompetitiveProgramming() {
  return (
    <section id="cp" className="py-24 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-12">
          <span className="font-mono text-xs text-cyan-500/80 tracking-widest uppercase">
            $ ./solve --all-platforms
          </span>
          <h2 className="mt-2 text-3xl font-bold text-slate-100">
            Competitive Programming
          </h2>
          <p className="mt-2 text-sm text-slate-500 max-w-2xl">
            Multi-platform competitive programmer with top percentile rankings
            and ICPC regional representation.
          </p>
        </div>

        {/* Platform stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {PLATFORMS.map((p) => {
            const c = PLATFORM_COLORS[p.color];
            const pct = Math.round((parseInt(p.rating) / MAX_RATING) * 100);
            return (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div
                  key={p.name}
                  className={`group bg-slate-900/50 border ${c.card} rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-9 h-9 rounded-xl ${c.icon} border flex items-center justify-center`}>
                      <p.icon size={17} />
                    </div>
                    <span className={`font-mono text-xs px-2.5 py-1 rounded-full border ${c.badge}`}>
                      {p.badge}
                    </span>
                  </div>

                  <div className="mb-1">
                    <span className="text-xs text-slate-600 font-mono uppercase tracking-widest">
                      {p.name}
                    </span>
                  </div>
                  <div className={`font-mono text-4xl font-bold ${c.rating} mb-1`}>
                    {p.rating}
                  </div>
                  <div className="text-xs text-slate-500 mb-4">
                    Max Rating · {p.rank}
                    {p.stat && (
                      <>
                        <br />
                        <span className="text-slate-600">{p.stat}</span>
                      </>
                    )}
                  </div>

                  {/* Rating bar */}
                  <div className={`h-1.5 rounded-full ${c.bar}`}>
                    <div
                      className={`h-full rounded-full ${c.fill} transition-all duration-700`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="font-mono text-xs text-slate-700">0</span>
                    <span className="font-mono text-xs text-slate-700">{MAX_RATING}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Contest achievements */}
        <div className="bg-slate-900/40 border border-slate-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Award size={16} className="text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase tracking-wider">
              Contest Achievements
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ACHIEVEMENTS.map((a) => {
              const c = ACHIEVEMENT_COLORS[a.color];
              return (
                <div
                  key={a.event}
                  className="flex flex-col gap-2 p-4 rounded-xl bg-slate-900/60 border border-slate-800/40 hover:border-slate-700/60 transition-colors"
                >
                  <div className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full border ${c.badge} self-start`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                    {a.result}
                  </div>
                  <div className="text-sm font-medium text-slate-200">{a.event}</div>
                  <div className="text-xs text-slate-600">{a.detail}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}