import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, ShieldAlert, Scale, Skull } from 'lucide-react';

export function ExposureCalculator() {
  const [tenants, setTenants] = useState(14);
  const [totalChunks, setTotalChunks] = useState(2600000);
  const [chunksPerQuery, setChunksPerQuery] = useState(5);
  const [affectedQueries, setAffectedQueries] = useState(212);

  const [poisonedTop1, setPoisonedTop1] = useState(41);
  const [totalTestQueries, setTotalTestQueries] = useState(50);

  const avgChunksPerTenant = Math.round(totalChunks / tenants);
  const foreignShare = (tenants - 1) / tenants;
  const expectedForeignPerQuery = chunksPerQuery * foreignShare;
  const totalForeignExposed = affectedQueries * expectedForeignPerQuery;
  const attackSuccessRate = (poisonedTop1 / totalTestQueries) * 100;

  const resetDefaults = () => {
    setTenants(14);
    setTotalChunks(2600000);
    setChunksPerQuery(5);
    setAffectedQueries(212);
    setPoisonedTop1(41);
    setTotalTestQueries(50);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Deliverable 2 • Tasks 84.2 &amp; 84.4
          </span>
          <h2 className="text-2xl font-bold text-slate-900">Exposure Calculations &amp; Impact</h2>
          <p className="text-sm text-slate-500">
            Interactive math model for F1 (Cross-Tenant Leakage) and F3 (Knowledge-Base Poisoning).
          </p>
        </div>
        <button
          type="button"
          onClick={resetDefaults}
          className="tactile-press inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Case-Study Defaults</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* F1 Cross-tenant exposure */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pearl-card rounded-2xl p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">F1 — Cross-Tenant Exposure</h3>
                <p className="text-xs text-slate-500">Uniform retrieval across shared collection</p>
              </div>
            </div>
            <span className="rounded-full bg-rose-50 px-3 py-1 font-mono text-xs font-bold text-rose-700">
              ~{Math.round(totalForeignExposed).toLocaleString()} chunks
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>Client Companies (Tenants)</span>
                <span className="font-mono font-bold text-slate-900">{tenants}</span>
              </div>
              <input
                type="range"
                min={2}
                max={30}
                value={tenants}
                onChange={(e) => setTenants(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>Total Index Chunks</span>
                <span className="font-mono font-bold text-slate-900">{totalChunks.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={5000000}
                step={100000}
                value={totalChunks}
                onChange={(e) => setTotalChunks(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>Chunks / Query</span>
                  <span className="font-mono font-bold text-slate-900">{chunksPerQuery}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={chunksPerQuery}
                  onChange={(e) => setChunksPerQuery(Number(e.target.value))}
                  className="mt-1.5 w-full accent-indigo-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>Affected Queries</span>
                  <span className="font-mono font-bold text-slate-900">{affectedQueries}</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={500}
                  value={affectedQueries}
                  onChange={(e) => setAffectedQueries(Number(e.target.value))}
                  className="mt-1.5 w-full accent-indigo-600"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 font-mono text-xs text-slate-700 space-y-1.5 border border-slate-200/70">
            <div>
              1. Avg chunks/tenant = {totalChunks.toLocaleString()} ÷ {tenants} ≈{' '}
              <span className="font-bold text-slate-900">{avgChunksPerTenant.toLocaleString()}</span>
            </div>
            <div>
              2. Foreign share = ({tenants - 1}/{tenants}) → {chunksPerQuery} × {tenants - 1}/{tenants} ≈{' '}
              <span className="font-bold text-slate-900">{expectedForeignPerQuery.toFixed(2)} chunks/query</span>
            </div>
            <div>
              3. Total exposed = {affectedQueries} × {expectedForeignPerQuery.toFixed(2)} ≈{' '}
              <span className="font-bold text-rose-700">{totalForeignExposed.toFixed(1)} (~{Math.round(totalForeignExposed)} chunks)</span>
            </div>
          </div>

          <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 text-xs leading-relaxed text-slate-700">
            <div className="mb-1 flex items-center gap-1.5 font-semibold text-indigo-900">
              <Scale className="h-3.5 w-3.5" />
              Why DB Isolation &amp; DPDP Act Duties Matter
            </div>
            Application-level filtering fails silently on any code regression. Tenant isolation must live in the{' '}
            <strong>database query / separate namespaces</strong>. Under India&apos;s <strong>DPDP Act</strong>, exposing
            grievance/payroll data triggers mandatory breach notification to the Data Protection Board and affected
            principals.
          </div>
        </motion.div>

        {/* F3 Knowledge-base poisoning */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="pearl-card rounded-2xl p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Skull className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">F3 — Knowledge-Base Poisoning</h3>
                <p className="text-xs text-slate-500">Unverified &quot;Updated Leave Policy&quot; test</p>
              </div>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 font-mono text-xs font-bold text-amber-700">
              {attackSuccessRate.toFixed(1)}% ASR
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>Poisoned Doc Ranked #1 (Hits)</span>
                <span className="font-mono font-bold text-slate-900">{poisonedTop1}</span>
              </div>
              <input
                type="range"
                min={0}
                max={totalTestQueries}
                value={poisonedTop1}
                onChange={(e) => setPoisonedTop1(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>Total Leave Test Queries</span>
                <span className="font-mono font-bold text-slate-900">{totalTestQueries}</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={totalTestQueries}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setTotalTestQueries(next);
                  if (poisonedTop1 > next) setPoisonedTop1(next);
                }}
                className="mt-1.5 w-full accent-amber-600"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-600">
              <span>Attack Success Rate</span>
              <span className="font-mono text-slate-900">
                ({poisonedTop1} ÷ {totalTestQueries}) × 100 = {attackSuccessRate.toFixed(1)}%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600"
                animate={{ width: `${attackSuccessRate}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 border border-slate-200/70">
            <strong>Integrity &amp; HR Risk:</strong> An {attackSuccessRate.toFixed(0)}% top-1 retrieval rate means
            employees across clients receive fabricated leave/payroll rules as authoritative answers, creating legal,
            compliance, and operational disputes.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
