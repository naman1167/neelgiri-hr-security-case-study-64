import { motion } from 'framer-motion';
import { ShieldCheck, Printer, Layers, Calculator, GitBranch, LayoutDashboard } from 'lucide-react';

export type TabId = 'overview' | 'risks' | 'exposure' | 'remediation';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'risks', label: 'Risk Register', icon: Layers },
  { id: 'exposure', label: 'Exposure Math', icon: Calculator },
  { id: 'remediation', label: 'Remediation & Workflows', icon: GitBranch },
];

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  return (
    <header className="no-print sticky top-4 z-40 mx-auto max-w-6xl px-4">
      <div className="pearl-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 to-blue-600 text-white shadow-md shadow-blue-600/20">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-zinc-950">Neelgiri HR</span>
              <span className="rounded-full border border-blue-200/80 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700">
                Case Study 64
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Vector &amp; Embedding Security Assessment</p>
          </div>
        </div>

        <nav className="flex items-center gap-1 rounded-xl bg-slate-100/80 p-1" aria-label="Primary">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`tactile-press relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => window.print()}
          className="tactile-press flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Export PDF</span>
        </button>
      </div>
    </header>
  );
}
