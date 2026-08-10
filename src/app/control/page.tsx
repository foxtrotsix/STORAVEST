'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getMainControllers } from '@/lib/data';
import type { MainController } from '@/lib/types';
import Sidebar from '@/components/layout/Sidebar';
import MapView from '@/components/control/MapView';
import ControlSidebar from '@/components/control/ControlSidebar';

export default function ControlPage() {
  const [controllers, setControllers] = useState<MainController[]>([]);
  const [selectedMc, setSelectedMc] = useState<MainController | null>(null);

  useEffect(() => {
    const tick = () => setControllers(getMainControllers());
    tick();
    const interval = setInterval(tick, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-[var(--bg-primary)] lg:flex lg:flex-row lg:overflow-hidden">
        <div className="flex min-h-full min-w-0 flex-1 flex-col p-5 pt-20 sm:p-6 sm:pt-20 lg:pt-6">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="mb-4 shrink-0"
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
              Barn Control
            </h1>
            <p className="text-[15px] sm:text-[16px] text-[var(--text-tertiary)] mt-1.5">
              Click a pinpoint on the map to open controls
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="flex-1 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl overflow-hidden min-h-[350px] sm:min-h-0"
          >
            <MapView controllers={controllers} onSelect={setSelectedMc} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-5 mt-4 shrink-0"
          >
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500" />
              <span className="text-[12px] sm:text-[13px] font-medium text-[var(--text-tertiary)]">Healthy</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="text-[12px] sm:text-[13px] font-medium text-[var(--text-tertiary)]">Warning</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="text-[12px] sm:text-[13px] font-medium text-[var(--text-tertiary)]">Critical</span>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {selectedMc && (
            <ControlSidebar
              key={selectedMc.id}
              controller={selectedMc}
              onClose={() => setSelectedMc(null)}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
