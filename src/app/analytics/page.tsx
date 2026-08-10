'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '@/components/layout/Sidebar';
import RealtimeChart from '@/components/analytics/RealtimeChart';
import AiStatusBox, { SuggestionBox } from '@/components/analytics/AiStatusBox';
import { MAIN_CONTROLLERS } from '@/lib/data';

export default function AnalyticsPage() {
  const [selectedMc, setSelectedMc] = useState('ALL');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const options = ['ALL', ...MAIN_CONTROLLERS];
  const selectedLabel = selectedMc === 'ALL' ? 'All Controllers' : selectedMc;

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-[var(--bg-primary)]">
        <div className="desktop-scroll-ambient mx-auto max-w-[1200px] p-5 pt-20 sm:p-7 lg:pt-7">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="mb-6 sm:mb-8"
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
              Analytics
            </h1>
            <p className="text-[15px] sm:text-[16px] text-[var(--text-tertiary)] mt-1.5">
              Real-time sensor trends & AI-powered predictions
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative mb-6 block sm:inline-block"
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex w-full items-center gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-3 text-[15px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 sm:w-auto dark:hover:border-emerald-700"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="mr-3">{selectedLabel}</span>
              <motion.span
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-[var(--text-tertiary)]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </motion.span>
            </button>

            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full z-20 mt-2 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] sm:w-[240px]"
                >
                  {options.map((opt) => {
                    const active = opt === selectedMc;
                    const label = opt === 'ALL' ? 'All Controllers' : opt;
                    const site = opt === 'ALL' ? '' : opt.split('_')[0];

                    return (
                      <button
                        key={opt}
                        onClick={() => {
                          setSelectedMc(opt);
                          setDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-3.5 px-5 py-3 text-[15px] text-left transition-colors duration-150 ${
                          active
                            ? 'bg-emerald-50 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400 font-medium'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-primary)]'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            active ? 'bg-emerald-500' : 'bg-[var(--border)]'
                          }`}
                        />
                        <span>{label}</span>
                        {site && (
                          <span className="ml-auto text-[12px] text-[var(--text-tertiary)] font-mono">
                            {site}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              </>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-6"
          >
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--text-primary)] mb-5">
              Realtime Sensor Trends
            </h3>
            <RealtimeChart selectedMc={selectedMc} />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 pb-8">
            <AiStatusBox />
            <SuggestionBox />
          </div>
        </div>
      </main>
    </div>
  );
}
