'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { MainController } from '@/lib/types';

function ToggleControl({ label, icon, onToggle }: {
  label: string; icon: string; onToggle: (state: boolean) => void;
}) {
  const [on, setOn] = useState(false);

  return (
    <div className="flex items-center justify-between py-4 px-1 border-b border-[var(--border-soft)] last:border-0">
      <div className="flex items-center gap-3.5">
        <span className="text-lg">{icon}</span>
        <span className="text-[15px] font-medium text-[var(--text-primary)]">{label}</span>
      </div>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => { const next = !on; setOn(next); onToggle(next); }}
        aria-label={`${on ? 'Turn off' : 'Turn on'} ${label}`}
        aria-pressed={on}
        className={`relative w-[48px] h-[28px] rounded-full transition-all duration-300 ${
          on ? 'bg-gradient-to-r from-emerald-400 to-teal-500' : 'bg-[var(--border)]'
        }`}
      >
        <motion.span
          animate={{ x: on ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-[3px] w-[22px] h-[22px] bg-white rounded-full"
        />
      </motion.button>
    </div>
  );
}

export default function ControlSidebar({ controller, onClose }: {
  controller: MainController | null;
  onClose: () => void;
}) {
  const [fanSpeed, setFanSpeed] = useState(50);
  const [lightLevel, setLightLevel] = useState(70);

  return (
    <AnimatedSidebar show={!!controller} onClose={onClose}>
      {controller && (
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">{controller.name}</h2>
              <p className="text-[14px] text-[var(--text-tertiary)] font-mono">{controller.id}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              aria-label="Close controls"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[var(--bg-primary)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </motion.button>
          </div>

          <div className="bg-[var(--bg-primary)] rounded-xl p-5 mb-7">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-3.5">Status</p>
            <div className="space-y-3 text-[15px]">
              <div className="flex justify-between">
                <span className="text-[var(--text-tertiary)]">Connection</span>
                <span className={`font-medium ${controller.status === 'ACTIVE' ? 'text-emerald-500' : 'text-red-500'}`}>{controller.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-tertiary)]">Health</span>
                <span className={`font-medium ${controller.health === 'HEALTH' ? 'text-emerald-500' : controller.health === 'WARNING' ? 'text-amber-500' : 'text-red-500'}`}>{controller.health}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-tertiary)]">Location</span>
                <span className="font-mono text-[14px] text-[var(--text-secondary)]">{controller.location[0].toFixed(4)}, {controller.location[1].toFixed(4)}</span>
              </div>
            </div>
          </div>

          <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-3.5">Controls</p>

          <div className="rounded-xl border border-[var(--border)] overflow-hidden mb-7">
            <ToggleControl label="Main Lamp" icon="💡" onToggle={(s) => console.log('lamp:', s)} />
            <ToggleControl label="Exhaust Fan" icon="🌀" onToggle={(s) => console.log('fan:', s)} />
            <ToggleControl label="Dehumidifier" icon="💧" onToggle={(s) => console.log('dehumid:', s)} />
            <ToggleControl label="Heater" icon="🔥" onToggle={(s) => console.log('heater:', s)} />
            <ToggleControl label="Misting System" icon="🌫️" onToggle={(s) => console.log('mist:', s)} />
            <ToggleControl label="Alarm Siren" icon="🚨" onToggle={(s) => console.log('alarm:', s)} />
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2.5">
                <span className="text-[14px] font-medium text-[var(--text-secondary)]">Fan Speed</span>
                <span className="text-[14px] font-semibold text-emerald-600 dark:text-emerald-400">{fanSpeed}%</span>
              </div>
              <input type="range" min={0} max={100} value={fanSpeed} onChange={(e) => setFanSpeed(Number(e.target.value))}
                className="w-full h-2.5 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500 [&::-webkit-slider-thumb]:cursor-pointer"
                style={{ background: `linear-gradient(to right, #10b981 0%, #10b981 ${fanSpeed}%, var(--border) ${fanSpeed}%, var(--border) 100%)` }}
              />
            </div>
            <div>
              <div className="flex justify-between mb-2.5">
                <span className="text-[14px] font-medium text-[var(--text-secondary)]">Light Level</span>
                <span className="text-[14px] font-semibold text-amber-600 dark:text-amber-400">{lightLevel}%</span>
              </div>
              <input type="range" min={0} max={100} value={lightLevel} onChange={(e) => setLightLevel(Number(e.target.value))}
                className="w-full h-2.5 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-500 [&::-webkit-slider-thumb]:cursor-pointer"
                style={{ background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${lightLevel}%, var(--border) ${lightLevel}%, var(--border) 100%)` }}
              />
            </div>
          </div>
        </div>
      )}
    </AnimatedSidebar>
  );
}

function AnimatedSidebar({ show, onClose, children }: { show: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!show) return null;
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-20 lg:hidden" onClick={onClose}
      />
      <motion.aside
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 350, damping: 35 }}
        className="w-full sm:w-[360px] lg:w-[340px] bg-[var(--bg-secondary)] border-l border-[var(--border)] h-full overflow-y-auto shrink-0 z-30 fixed right-0 top-0 lg:relative lg:z-auto"
      >
        {children}
      </motion.aside>
    </>
  );
}
