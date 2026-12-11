import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle2, FileCheck2, Trash2, Lock } from 'lucide-react';
import {
  UPLOAD_WORKFLOW_STEPS,
  DELETION_WORKFLOW_STEPS,
  type WorkflowStep,
} from '../data/caseStudyData';

function PipelineSimulator({
  title,
  subtitle,
  steps,
  accent,
  icon: Icon,
}: {
  title: string;
  subtitle: string;
  steps: WorkflowStep[];
  accent: 'indigo' | 'emerald';
  icon: typeof FileCheck2;
}) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [running, setRunning] = useState(false);

  const runSimulation = () => {
    if (running) return;
    setRunning(true);
    setActiveStep(0);
    steps.forEach((_, idx) => {
      setTimeout(() => {
        setActiveStep(idx);
        if (idx === steps.length - 1) setRunning(false);
      }, idx * 550);
    });
  };

  const ringColor = accent === 'indigo' ? 'border-indigo-500 bg-indigo-50/70' : 'border-emerald-500 bg-emerald-50/70';
  const badgeColor = accent === 'indigo' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700';

  return (
    <div className="pearl-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              accent === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500">{subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={runSimulation}
          disabled={running}
          className="tactile-press inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{running ? 'Simulating…' : 'Run Simulation'}</span>
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-5">
        {steps.map((step, idx) => {
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <motion.button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              whileTap={{ transform: 'scale(0.97)' }}
              className={`relative text-left rounded-xl border p-3.5 transition-colors ${
                isCurrent
                  ? 'border-transparent bg-white'
                  : isDone
                  ? 'border-zinc-200 bg-white'
                  : 'border-zinc-100 bg-zinc-50/70 opacity-70'
              }`}
            >
              {isCurrent && (
                <motion.span
                  layoutId={`glider-${title}`}
                  transition={{ type: 'spring', duration: 0.45, bounce: 0.2 }}
                  className={`pointer-events-none absolute inset-0 rounded-xl border-2 ${ringColor}`}
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-1">
                <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${badgeColor}`}>
                  {step.badge}
                </span>
                {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
              </div>
              <div className="relative z-10 mt-2 text-xs font-bold text-zinc-900">{step.title}</div>
              <div className="relative z-10 mt-0.5 text-[11px] text-zinc-500">{step.subtitle}</div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={steps[activeStep].id}
          initial={{ opacity: 0, transform: 'translateY(4px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          exit={{ opacity: 0, transform: 'translateY(-4px)' }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 text-xs text-zinc-700"
        >
          <span className="font-semibold text-zinc-900">{steps[activeStep].title}: </span>
          {steps[activeStep].detail}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const HARDENING_CONTROLS = [
  'F1: Enforce tenant_id filter in DB query / separate per-tenant namespaces',
  'F2: Classify grievance embeddings as Personal Data; stop raw vendor exports',
  'F3: Dual-control approval + provenance metadata + verified_source ranking boost',
  'F4: Enable SSO + MFA, RBAC least privilege, VPN/IP allowlist, and TLS/AES-256 on console',
  'F5: Link vectors via source_record_id + event-driven purge + scheduled orphan reconciliation',
];

export function RemediationWorkflows() {
  const [checked, setChecked] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true, 3: true, 4: true });

  return (
    <section className="space-y-6">
      <div>
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
          Deliverable 3 • Tasks 84.4 &amp; 84.5
        </span>
        <h2 className="text-2xl font-bold text-slate-900">Remediation Plan &amp; Technical Workflows</h2>
        <p className="text-sm text-slate-500">
          Interactive simulations for Secure Document Upload (F3) and Deletion / Orphan Audit (F5).
        </p>
      </div>

      <PipelineSimulator
        title="F3 — Secure Document-Upload Workflow"
        subtitle="Submission → Validation → Review/Approval → Provenance Indexing → Monitoring"
        steps={UPLOAD_WORKFLOW_STEPS}
        accent="indigo"
        icon={FileCheck2}
      />

      <PipelineSimulator
        title="F5 — Deletion & Orphan-Detection Workflow"
        subtitle="HR Deletion → Event → Vector Lookup → Purge → Audit & Scheduled Reconciliation"
        steps={DELETION_WORKFLOW_STEPS}
        accent="emerald"
        icon={Trash2}
      />

      <div className="pearl-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-indigo-600" />
          <h3 className="text-base font-bold text-slate-900">Hardening &amp; Verification Checklist (F1–F5)</h3>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {HARDENING_CONTROLS.map((item, idx) => (
            <label
              key={idx}
              className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3 text-xs text-slate-700 hover:bg-slate-50"
            >
              <input
                type="checkbox"
                checked={!!checked[idx]}
                onChange={() => setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                className="mt-0.5 h-4 w-4 rounded accent-indigo-600"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
