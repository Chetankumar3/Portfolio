import { ExternalLink, FileText } from "lucide-react";

const RESUME_URL = import.meta.env.VITE_RESUME_PDF_URL;

export default function ResumePage() {
  return (
    <div className="min-h-screen pt-20 flex flex-col">
      {/* Header bar */}
      <div className="border-b border-slate-800/60 bg-slate-900/40 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
              <FileText size={15} className="text-cyan-400" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-200">Resume</h1>
              <p className="text-xs text-slate-600 font-mono">
                Chetankumar S Majjagi
              </p>
            </div>
          </div>
          {RESUME_URL && (
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all text-xs font-medium"
            >
              <ExternalLink size={13} />
              Open PDF
            </a>
          )}
        </div>
      </div>

      {/* PDF viewer */}
      <div className="flex-1 p-4 md:p-6">
        <div className="max-w-5xl mx-auto h-full">
          {RESUME_URL ? (
            <iframe
              src={`${RESUME_URL}#view=FitH`}
              title="Chetankumar S Majjagi — Resume"
              className="w-full rounded-xl border border-slate-800/60 shadow-xl shadow-black/30"
              style={{ height: "calc(100vh - 160px)", minHeight: "600px" }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-96 rounded-xl border border-dashed border-slate-700/60 text-slate-600">
              <FileText size={36} className="mb-3 opacity-40" />
              <p className="font-mono text-sm">
                Set{" "}
                <code className="text-cyan-500/70 bg-slate-800/60 px-1.5 py-0.5 rounded text-xs">
                  VITE_RESUME_PDF_URL
                </code>{" "}
                in your .env file
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}