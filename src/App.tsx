import { useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Navbar, type TabId } from './components/Navbar';
import { OverviewHero } from './components/OverviewHero';
import { RiskRegister } from './components/RiskRegister';
import { ExposureCalculator } from './components/ExposureCalculator';
import { RemediationWorkflows } from './components/RemediationWorkflows';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFC] pb-16">
        <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

        <main className="mx-auto mt-8 max-w-6xl px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'overview' && <OverviewHero onNavigate={setActiveTab} />}
              {activeTab === 'risks' && <RiskRegister />}
              {activeTab === 'exposure' && <ExposureCalculator />}
              {activeTab === 'remediation' && <RemediationWorkflows />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
