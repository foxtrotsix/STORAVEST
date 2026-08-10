'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { getAiStatus } from '@/lib/data';
import type { AiStatus } from '@/lib/types';

const predictionConfig: Record<string, { color: string; bg: string; dot: string }> = {
  STABLE: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900', dot: 'bg-emerald-500' },
  INCREASING: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900', dot: 'bg-amber-500' },
  DECREASING: { color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900', dot: 'bg-orange-500' },
  CRITICAL: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900', dot: 'bg-red-500' },
};

export default function AiStatusBox() {
  const [status, setStatus] = useState<AiStatus | null>(null);

  useEffect(() => {
    const tick = () => setStatus(getAiStatus());
    tick();
    const interval = setInterval(tick, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!status) return null;

  const predictions = [
    { label: 'CO₂ Trend', value: status.co2Prediction },
    { label: 'Humidity Trend', value: status.humidityPrediction },
    { label: 'Temperature Trend', value: status.temperaturePrediction },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6"
    >
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </div>
        <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
          AI LSTM Prediction Status
        </h3>
      </div>

      <div className="space-y-1.5">
        {predictions.map((p) => {
          const cfg = predictionConfig[p.value];
          return (
            <div key={p.label} className="flex items-center justify-between py-3 px-3.5 rounded-xl hover:bg-[var(--bg-primary)] transition-colors duration-150">
              <span className="text-[15px] text-[var(--text-secondary)]">{p.label}</span>
              <span className={`inline-flex items-center gap-2 text-[14px] font-semibold px-3 py-1.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                {p.value}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-5 border-t border-[var(--border-soft)]">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[14px] text-[var(--text-tertiary)]">Model Confidence</span>
          <motion.span
            key={status.confidence}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-[15px] font-semibold text-[var(--text-primary)]"
          >
            {status.confidence}%
          </motion.span>
        </div>
        <div className="w-full bg-[var(--bg-primary)] rounded-full h-2.5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${status.confidence}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-600"
          />
        </div>
      </div>

      <p className="text-[13px] text-[var(--text-tertiary)] mt-3.5">
        Updated {status.timestamp.slice(11, 19)}
      </p>
    </motion.div>
  );
}

export function SuggestionBox() {
  const suggestions = useMemo(() => [
    'CO₂ levels are stable across all barns — no immediate ventilation adjustments needed.',
    'Humidity in KCD_01 is trending upward. Consider activating dehumidifiers within 2 hours.',
    'Temperature in YBA_04 is approaching the upper threshold. Monitor for the next 30 minutes.',
    'NRP_02 sensor module 2 shows intermittent disconnection — schedule maintenance.',
    'All controllers are operating within optimal ranges. System health is green across the board.',
    'CO₂ spike detected in NRP_03 — activate exhaust fan at 60% for 15 minutes.',
    'YBA_01 humidity dropping below optimal range. Suggest activating misting system.',
    'KCD_02 temperature stabilizing after ventilation adjustment. System recovering well.',
  ], []);

  const [msg, setMsg] = useState(suggestions[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsg(suggestions[Math.floor(Math.random() * suggestions.length)]);
    }, 8000);
    return () => clearInterval(interval);
  }, [suggestions]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 25 }}
      className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6"
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>
        <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
          AI Summary & Suggestions
        </h3>
      </div>

      <motion.div
        key={msg}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="bg-amber-50 dark:bg-amber-900 border border-amber-50 dark:border-amber-900 rounded-xl p-5"
      >
        <p className="text-[15px] text-amber-700 dark:text-amber-200 leading-relaxed">{msg}</p>
      </motion.div>
    </motion.div>
  );
}
