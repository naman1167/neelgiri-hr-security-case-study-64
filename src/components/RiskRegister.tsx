import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, ChevronRight } from 'lucide-react';
import { FINDINGS, type Finding, type RiskLabel } from '../data/caseStudyData';

const LABEL_STYLES: Record<RiskLabel, string> = {
  Critical: 'bg-rose-50 text-rose-700 border-rose-200',
  High: 'bg-amber-50 text-amber-700 border-amber-200',
  Medium: 'bg-sky-50 text-sky-700 border-sky-200',
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export function RiskRegister() {
  const [selected, setSelected] = useState<Finding | null>(null);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Deliverable 1 • Task 84.1
          </span>
          <h2 className="text-2xl font-bold text-slate-900">Risk Register &amp; OWASP LLM Mapping</h2>
          <p className="text-sm text-slate-500">
            Click any finding row to inspect evidence and full technical remediation steps.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono">
            Scale: 20–25 Critical · 15–19 High · 8–14 Medium · 1–7 Low
          </span>
        </div>
      </div>

      <div className="pearl-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200/80 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Rank</th>
                <th className="px-5 py-3.5">ID</th>
                <th className="px-5 py-3.5">Finding</th>
                <th className="px-5 py-3.5">OWASP LLM Top 10</th>
                <th className="px-4 py-3.5 text-center">L</th>
                <th className="px-4 py-3.5 text-center">I</th>
                <th className="px-4 py-3.5 text-center">Score</th>
                <th className="px-5 py-3.5">Severity</th>
                <th className="px-4 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FINDINGS.map((f) => (
                <tr
                  key={f.id}
                  onClick={() => setSelected(f)}
                  className="cursor-pointer transition-colors hover:bg-indigo-50/40"
                >
                  <td className="px-5 py-4 font-mono text-xs font-bold text-slate-500">#{f.rank}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs font-bold text-slate-800">
                      {f.id}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">{f.title}</div>
                    <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">{f.issue}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-block rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                      {f.owaspCode}
                    </span>
                    <div className="mt-1 text-[11px] text-slate-500">{f.owaspCategory}</div>
                  </td>
                  <td className="px-4 py-4 text-center font-mono text-xs font-semibold text-slate-700">
                    {f.likelihood}
                  </td>
                  <td className="px-4 py-4 text-center font-mono text-xs font-semibold text-slate-700">
                    {f.impact}
                  </td>
                  <td className="px-4 py-4 text-center font-mono text-sm font-bold text-slate-900">
                    {f.riskScore}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LABEL_STYLES[f.label]}`}
                    >
                      {f.label}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right text-slate-400">
                    <ChevronRight className="h-4 w-4" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-slate-900/25 backdrop-blur-xs"
            onClick={() => setSelected(null)}
          >
            <motion.aside
              initial={{ transform: 'translateX(100%)' }}
              animate={{ transform: 'translateX(0%)' }}
              exit={{ transform: 'translateX(100%)' }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
                      {selected.id}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LABEL_STYLES[selected.label]}`}
                    >
                      {selected.label} ({selected.riskScore}/25)
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{selected.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="tactile-press rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Vulnerability Description
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-slate-700">{selected.issue}</p>
                </div>

                <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800">
                    <AlertCircle className="h-4 w-4" />
                    Assessment Evidence
                  </div>
                  <p className="mt-1.5 text-slate-700">{selected.evidence}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Recommended Remediation
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {selected.remediationSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
