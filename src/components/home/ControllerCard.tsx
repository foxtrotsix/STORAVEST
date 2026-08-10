'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MainController } from '@/lib/types';
import { StatusBadge, HealthBadge, SensorCapsule } from './StatusBadge';

export default function ControllerCard({ controller, index }: { controller: MainController; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const gradientMap: Record<string, string> = {
    HEALTH: 'from-emerald-400 to-teal-500',
    WARNING: 'from-amber-400 to-orange-500',
    DECAY: 'from-red-400 to-rose-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, type: 'spring', stiffness: 300, damping: 25 }}
      className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 sm:p-5 text-left group"
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className={`w-3 h-3 rounded-full bg-gradient-to-br shrink-0 ${
            controller.status === 'ACTIVE'
              ? gradientMap[controller.health]
              : 'from-zinc-400 to-zinc-500'
          }`} />
          <div className="min-w-0">
            <h3 className="font-semibold text-[15px] sm:text-[16px] text-[var(--text-primary)] group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
              {controller.name}
            </h3>
            <p className="text-[12px] sm:text-[13px] text-[var(--text-tertiary)] font-mono">{controller.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <span className="hidden sm:inline"><StatusBadge status={controller.status} /></span>
          <span className="hidden sm:inline"><HealthBadge health={controller.health} /></span>
          <motion.span
            animate={{ rotate: expanded ? 90 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="text-[var(--text-tertiary)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </motion.span>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--border-soft)] px-4 sm:px-5 py-4 bg-[var(--bg-primary)]">
              <div className="flex gap-2.5 mb-3.5 sm:hidden">
                <StatusBadge status={controller.status} />
                <HealthBadge health={controller.health} />
              </div>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="min-w-[480px] px-4 sm:px-0">
                  <table className="w-full text-[14px] sm:text-[15px]">
                    <thead>
                      <tr className="text-[var(--text-tertiary)] border-b border-[var(--border-soft)]">
                        <th className="text-left py-2.5 font-medium text-[12px] sm:text-[13px] uppercase tracking-wider">Module</th>
                        <th className="text-left py-2.5 font-medium text-[12px] sm:text-[13px] uppercase tracking-wider">Humidity</th>
                        <th className="text-left py-2.5 font-medium text-[12px] sm:text-[13px] uppercase tracking-wider">Temp</th>
                        <th className="text-left py-2.5 font-medium text-[12px] sm:text-[13px] uppercase tracking-wider">CO₂</th>
                        <th className="text-left py-2.5 font-medium text-[12px] sm:text-[13px] uppercase tracking-wider">Token</th>
                      </tr>
                    </thead>
                    <tbody>
                      {controller.sensorModules.map((sm) => (
                        <tr key={sm.id} className="border-b border-[var(--border-soft)] last:border-0 hover:bg-emerald-50/30 dark:hover:bg-emerald-50/[0.02] transition-colors">
                          <td className="py-3 text-[var(--text-primary)] font-mono text-[13px] sm:text-[14px]">
                            {sm.id}
                          </td>
                          <td className="py-3">
                            <SensorCapsule value={sm.humidity} unit="%" low={30} high={70} criticalLow={20} criticalHigh={80} />
                          </td>
                          <td className="py-3">
                            <SensorCapsule value={sm.temperature} unit="°C" low={15} high={38} criticalLow={10} criticalHigh={45} />
                          </td>
                          <td className="py-3">
                            <SensorCapsule value={sm.co2} unit="ppm" low={400} high={1800} criticalLow={200} criticalHigh={2200} />
                          </td>
                          <td className="py-3 font-mono text-[12px] sm:text-[13px] text-[var(--text-tertiary)] max-w-[90px] truncate">
                            {sm.token}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
