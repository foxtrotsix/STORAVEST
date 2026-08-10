'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getMainControllers } from '@/lib/data';
import type { MainController } from '@/lib/types';
import Sidebar from '@/components/layout/Sidebar';
import ControllerCard from '@/components/home/ControllerCard';

function StatCard({ label, value, sub, color, icon, delay }: {
  label: string; value: number; sub: string;
  color: 'emerald' | 'red' | 'amber' | 'blue';
  icon: string;
  delay: number;
}) {
  const cfg = {
    emerald: { grad: 'from-emerald-500 to-teal-600' },
    red: { grad: 'from-red-500 to-rose-600' },
    amber: { grad: 'from-amber-500 to-orange-600' },
    blue: { grad: 'from-blue-500 to-indigo-600' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 300, damping: 25 }}
      className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-5 transition-colors duration-200"
    >
      <div className="flex items-center justify-between mb-3.5">
        <p className="text-[13px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
          {label}
        </p>
        <span className="text-xl">{icon}</span>
      </div>
      <motion.p
        key={value}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className={`text-4xl font-bold bg-gradient-to-br ${cfg[color].grad} bg-clip-text text-transparent`}
      >
        {value}
      </motion.p>
      <p className="text-[13px] text-[var(--text-tertiary)] mt-1">{sub}</p>
    </motion.div>
  );
}

export default function HomePage() {
  const [controllers, setControllers] = useState<MainController[]>([]);

  useEffect(() => {
    const tick = () => setControllers(getMainControllers());
    tick();
    const interval = setInterval(tick, 3000);
    return () => clearInterval(interval);
  }, []);

  const activeCount = controllers.filter((c) => c.status === 'ACTIVE').length;
  const disconnectedCount = controllers.filter((c) => c.status === 'DISCONNECTED').length;
  const healthCount = controllers.filter((c) => c.health === 'HEALTH').length;
  const warningCount = controllers.filter((c) => c.health === 'WARNING').length;
  const decayCount = controllers.filter((c) => c.health === 'DECAY').length;

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-[var(--bg-primary)]">
        <div className="desktop-scroll-ambient mx-auto max-w-6xl p-5 pt-20 sm:p-7 lg:pt-7">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 25 }}
            className="mb-6 sm:mb-8"
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
              Dashboard
            </h1>
            <p className="text-[15px] sm:text-[16px] text-[var(--text-tertiary)] mt-1.5">
              Real-time barn monitoring overview
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <StatCard label="Active" value={activeCount} sub="online" color="emerald" icon="🟢" delay={0.15} />
            <StatCard label="Offline" value={disconnectedCount} sub="disconnected" color="red" icon="🔴" delay={0.2} />
            <StatCard label="Healthy" value={healthCount} sub="barns ok" color="blue" icon="💚" delay={0.25} />
            <StatCard label="Alerts" value={warningCount + decayCount} sub={`${warningCount}w / ${decayCount}c`} color="amber" icon="⚠️" delay={0.3} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5"
          >
            <h2 className="text-[16px] sm:text-[17px] font-semibold text-[var(--text-primary)]">
              Main Controllers
            </h2>
            <p className="text-[13px] sm:text-[14px] text-[var(--text-tertiary)] mt-0.5">
              Click to expand and view sensor data
            </p>
          </motion.div>

          <div className="space-y-3 pb-8">
            {controllers.map((mc, i) => (
              <ControllerCard key={mc.id} controller={mc} index={i} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
