'use client';

import type { ControllerStatus, HealthStatus } from '@/lib/types';

export function StatusBadge({ status }: { status: ControllerStatus }) {
  const isActive = status === 'ACTIVE';
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wider rounded-full ${
      isActive
        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-400'
        : 'bg-red-50 text-red-600 dark:bg-red-900 dark:text-red-400'
    }`}>
      <span className="relative flex w-2 h-2">
        <span className={`absolute inset-0 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-red-500'}`} />
      </span>
      {status}
    </span>
  );
}

export function HealthBadge({ health }: { health: HealthStatus }) {
  const colors = {
    HEALTH: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-400',
    WARNING: 'bg-amber-50 text-amber-600 dark:bg-amber-900 dark:text-amber-400',
    DECAY: 'bg-red-50 text-red-600 dark:bg-red-900 dark:text-red-400',
  };
  const dots = {
    HEALTH: 'bg-emerald-500',
    WARNING: 'bg-amber-500',
    DECAY: 'bg-red-500',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wider rounded-full ${colors[health]}`}>
      <span className={`w-2 h-2 rounded-full ${dots[health]}`} />
      {health}
    </span>
  );
}

export function SensorCapsule({ value, unit, low, high, criticalLow, criticalHigh }: {
  value: number | null;
  unit: string;
  low: number;
  high: number;
  criticalLow: number;
  criticalHigh: number;
}) {
  if (value === null) {
    return (
      <span className="inline-flex px-3 py-1 text-[13px] font-medium rounded-full bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
        ---
      </span>
    );
  }

  let colors: string;
  if (value >= criticalHigh || value <= criticalLow) {
    colors = 'bg-red-50 text-red-600 dark:bg-red-900 dark:text-red-400';
  } else if (value >= high || value <= low) {
    colors = 'bg-amber-50 text-amber-600 dark:bg-amber-900 dark:text-amber-400';
  } else {
    colors = 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-400';
  }

  return (
    <span className={`inline-flex px-3 py-1 text-[13px] font-medium rounded-full ${colors}`}>
      {value}{unit}
    </span>
  );
}
