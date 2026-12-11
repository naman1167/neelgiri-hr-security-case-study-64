import { useEffect, useState } from 'react';
import { motion, animate, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Database,
  ShieldAlert,
  AlertTriangle,
  Lock,
  Unlock,
  Sparkles,
  Activity,
} from 'lucide-react';
import { FINDINGS } from '../data/caseStudyData';
import type { TabId } from './Navbar';

interface OverviewHeroProps {
  onNavigate: (tab: TabId) => void;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 0.9,
      ease: EASE_OUT,
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <span>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const KPI_CARDS = [
  {
    label: 'Client Tenants',
    num: 14,
    decimals: 0,
    suffix: '',
    sub: 'Shared single collection',
    icon: Building2,
    accent: 'text-blue-700 bg-blue-50 border border-blue-200/70',
  },
  {
    label: 'Vector Chunks',
    num: 2.6,
    decimals: 1,
    suffix: 'M',
    sub: '~185,714 chunks / tenant',
    icon: Database,
    accent: 'text-emerald-700 bg-emerald-50 border border-emerald-200/70',
  },
  {
    label: 'Critical & High Risks',
    num: 4,
    decimals: 0,
    suffix: ' / 5',
    sub: 'Max score 25 (F1)',
    icon: ShieldAlert,
    accent: 'text-rose-700 bg-rose-50 border border-rose-200/70',
  },
  {
    label: 'Poisoning Success',
    num: 82,
    decimals: 0,
    suffix: '%',
    sub: '41 / 50 leave queries',
    icon: AlertTriangle,
    accent: 'text-amber-700 bg-amber-50 border border-amber-200/70',
  },
];

const TENANTS = Array.from({ length: 14 }, (_, i) => `T${i + 1}`);

export function OverviewHero({ onNavigate }: OverviewHeroProps) {
  const [isolated, setIsolated] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section className="space-y-6">
      {/* Top Bento Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, transform: 'translateY(14px) scale(0.98)' }}
          animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="pearl-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 lg:col-span-7"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-blue-100/80 via-indigo-100/60 to-sky-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-100/60 via-teal-50/50 to-sky-100/60 blur-3xl" />

          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3 py-1 text-xs font-semibold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              LLMs, RAG &amp; Agentic AI (CO4) • Case Study 64
            </div>

            <h1 className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Neelgiri HR Shared Services Centre
            </h1>

            <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
              Enterprise RAG &amp; Vector Database security posture across{' '}
              <span className="font-semibold text-zinc-900">14 client companies</span> and{' '}
              <span className="font-semibold text-zinc-900">2.6M indexed chunks</span>. Quantifies
              cross-tenant leakage (F1), embedding inversion (F2), knowledge-base poisoning (F3),
              console exposure (F4), and orphan vectors (F5).
            </p>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap gap-3">
            <motion.button
              type="button"
              whileHover={{ transform: 'translateY(-1px)' }}
              whileTap={{ transform: 'scale(0.97)' }}
              onClick={() => onNavigate('risks')}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-zinc-900/15 transition hover:bg-zinc-800"
            >
              <span>Inspect Risk Register</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ transform: 'translateY(-1px)' }}
              whileTap={{ transform: 'scale(0.97)' }}
              onClick={() => onNavigate('exposure')}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white/90 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-white"
            >
              <span>Exposure Math</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ transform: 'translateY(-1px)' }}
              whileTap={{ transform: 'scale(0.97)' }}
              onClick={() => onNavigate('remediation')}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white/90 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-white"
            >
              <span>Simulate Workflows</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Live 14-Tenant Vector Cluster Visualizer */}
        <motion.div
          initial={reduce ? false : { opacity: 0, transform: 'translateY(14px) scale(0.98)' }}
          animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
          transition={{ delay: 0.08, duration: 0.45, ease: EASE_OUT }}
          className="pearl-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                F1 • Live Architecture Sim
              </span>
              <h2 className="text-base font-bold text-zinc-900">14-Tenant Vector Collection</h2>
            </div>
            <motion.button
              type="button"
              whileTap={{ transform: 'scale(0.95)' }}
              onClick={() => setIsolated((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                isolated
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              {isolated ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
              <span>{isolated ? 'DB Isolated' : 'Shared Leak'}</span>
            </motion.button>
          </div>

          <div className="my-4 grid grid-cols-7 gap-2">
            {TENANTS.map((t, i) => {
              const isQueried = i === 0;
              const isLeaked = !isolated && !isQueried && i % 3 === 0;
              return (
                <motion.div
                  key={t}
                  whileHover={{ transform: 'scale(1.06)' }}
                  animate={
                    isLeaked && !reduce
                      ? { transform: ['scale(1)', 'scale(1.07)', 'scale(1)'] }
                      : { transform: 'scale(1)' }
                  }
                  transition={
                    isLeaked
                      ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                      : { type: 'spring', duration: 0.45, bounce: 0.2 }
                  }
                  className={`relative flex h-10 flex-col items-center justify-center rounded-xl border font-mono text-[11px] font-bold transition-colors ${
                    isQueried
                      ? isolated
                        ? 'border-emerald-500 bg-emerald-600 text-white shadow-md shadow-emerald-500/25'
                        : 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/25'
                      : isLeaked
                      ? 'border-rose-300 bg-rose-50 text-rose-700'
                      : isolated
                      ? 'border-emerald-200/80 bg-emerald-50/50 text-emerald-800'
                      : 'border-zinc-200/80 bg-white text-zinc-600'
                  }`}
                >
                  {isLeaked && !reduce && (
                    <motion.span
                      animate={{ opacity: [0.55, 0], transform: ['scale(0.95)', 'scale(1.35)'] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-xl border border-rose-400"
                    />
                  )}
                  {t}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            key={isolated ? 'isolated' : 'leak'}
            initial={{ opacity: 0, transform: 'translateY(4px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="rounded-xl border border-zinc-200/70 bg-zinc-50/80 p-3 text-xs"
          >
            {isolated ? (
              <span className="font-medium text-emerald-800">
                ✓ Namespace / DB-level filter active: T1 queries return 0 foreign-tenant chunks.
              </span>
            ) : (
              <span className="font-medium text-rose-800">
                ⚠ App-only filter failed: T1 queries leaked ~984 foreign chunks across 212 queries.
              </span>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPI_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={reduce ? false : { opacity: 0, transform: 'translateY(12px) scale(0.97)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
              transition={{ delay: 0.06 * idx, duration: 0.4, ease: EASE_OUT }}
              className="pearl-card pearl-card-hover rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {card.label}
                </span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 font-mono text-3xl font-bold text-zinc-950">
                <AnimatedNumber value={card.num} decimals={card.decimals} suffix={card.suffix} />
              </div>
              <p className="mt-1 text-xs text-zinc-500">{card.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Bento Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, transform: 'translateY(12px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ delay: 0.14, duration: 0.4, ease: EASE_OUT }}
          className="pearl-card rounded-3xl p-6 lg:col-span-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                5×5 Risk Matrix
              </span>
              <h3 className="text-base font-bold text-zinc-900">Likelihood × Impact Heatmap</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('risks')}
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Open Table →
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {[5, 4, 3, 2, 1].map((l) =>
              [1, 2, 3, 4, 5].map((imp) => {
                const score = l * imp;
                const matching = FINDINGS.filter((f) => f.likelihood === l && f.impact === imp);
                const cellBg =
                  score >= 20
                    ? 'bg-rose-100/90 border-rose-200 text-rose-900'
                    : score >= 15
                    ? 'bg-amber-100/80 border-amber-200 text-amber-900'
                    : score >= 8
                    ? 'bg-sky-50/90 border-sky-200/80 text-sky-900'
                    : 'bg-emerald-50/70 border-emerald-200/60 text-emerald-900';

                return (
                  <motion.div
                    key={`${l}-${imp}`}
                    whileHover={{ transform: 'scale(1.06)' }}
                    transition={{ type: 'spring', duration: 0.35, bounce: 0.2 }}
                    onClick={() => matching.length > 0 && onNavigate('risks')}
                    className={`flex h-12 flex-col items-center justify-center rounded-xl border font-mono text-[11px] ${
                      matching.length > 0 ? 'cursor-pointer shadow-xs' : ''
                    } ${cellBg}`}
                    title={`Likelihood ${l} × Impact ${imp} = ${score}`}
                  >
                    {matching.length > 0 ? (
                      <span className="font-bold">{matching.map((m) => m.id).join(', ')}</span>
                    ) : (
                      <span className="opacity-45">{score}</span>
                    )}
                  </motion.div>
                );
              }),
            )}
          </div>
          <div className="flex justify-between font-mono text-[11px] text-zinc-500">
            <span>↑ Likelihood (1–5)</span>
            <span>Impact (1–5) →</span>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, transform: 'translateY(12px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ delay: 0.18, duration: 0.4, ease: EASE_OUT }}
          className="pearl-card rounded-3xl p-6 lg:col-span-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                Telemetry &amp; Privacy
              </span>
              <h3 className="text-base font-bold text-zinc-900">Inversion &amp; Orphan Audit</h3>
            </div>
            <Activity className="h-4 w-4 text-emerald-600" />
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-3.5">
              <div className="flex justify-between text-xs font-semibold text-zinc-700">
                <span>F2 — Grievance Vector Word Reconstruction</span>
                <span className="font-mono text-rose-700">60%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200/70">
                <motion.div
                  initial={{ transform: 'scaleX(0)' }}
                  animate={{ transform: 'scaleX(0.6)' }}
                  transition={{ duration: 0.8, ease: EASE_OUT }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-rose-500 to-rose-600"
                />
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-3.5">
              <div className="flex justify-between text-xs font-semibold text-zinc-700">
                <span>F3 — Poisoned Policy Top-1 Retrieval</span>
                <span className="font-mono text-blue-700">82% (41/50)</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200/70">
                <motion.div
                  initial={{ transform: 'scaleX(0)' }}
                  animate={{ transform: 'scaleX(0.82)' }}
                  transition={{ duration: 0.9, ease: EASE_OUT }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200/70 bg-zinc-50/70 px-4 py-3 text-xs">
              <span className="font-semibold text-zinc-700">F5 — Orphaned Employee Vectors</span>
              <span className="rounded-lg bg-zinc-900 px-2.5 py-1 font-mono font-bold text-white">
                1,840 vectors
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
