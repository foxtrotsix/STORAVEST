'use client';

import { useEffect, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getAnalyticsData } from '@/lib/data';
import type { AnalyticsData } from '@/lib/types';

const SERIES = [
  { key: 'avgTemperature', label: 'Temperature', color: '#f97360', unit: '°C', icon: '♨' },
  { key: 'avgHumidity', label: 'Humidity', color: '#38bdf8', unit: '%', icon: '●' },
  { key: 'avgCO2', label: 'CO₂', color: '#eab308', unit: 'ppm', icon: '◉' },
] as const;

function chartData(selectedMc: string): AnalyticsData[] {
  const all = getAnalyticsData();
  if (selectedMc !== 'ALL') {
    return all
      .filter((item) => item.controller_id === selectedMc)
      .map((item) => ({ ...item, timestamp: item.timestamp.slice(11, 19) }));
  }

  const grouped = new Map<string, AnalyticsData[]>();
  for (const item of all) grouped.set(item.timestamp, [...(grouped.get(item.timestamp) ?? []), item]);

  return [...grouped].map(([timestamp, items]) => ({
    timestamp: timestamp.slice(11, 19),
    controller_id: 'ALL',
    avgCO2: items.reduce((sum, item) => sum + item.avgCO2, 0) / items.length,
    avgHumidity: items.reduce((sum, item) => sum + item.avgHumidity, 0) / items.length,
    avgTemperature: items.reduce((sum, item) => sum + item.avgTemperature, 0) / items.length,
  }));
}

function RollingChart({ selectedMc }: { selectedMc: string }) {
  const [data, setData] = useState<AnalyticsData[]>(() => chartData(selectedMc));

  useEffect(() => {
    const interval = setInterval(() => {
      const newest = chartData(selectedMc).at(-1);
      if (!newest) return;

      setData((history) => {
        if (history.at(-1)?.timestamp === newest.timestamp) return history;
        return [...history, newest].slice(-61);
      });
    }, 30000);

    return () => clearInterval(interval);
  }, [selectedMc]);

  const latest = data.at(-1);

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]" aria-label="Sensor history for the last 30 minutes">
      <div className="flex flex-col gap-1 border-b border-[var(--border-soft)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h4 className="font-semibold text-[var(--text-primary)]">30-minute sensor history</h4>
          <p className="text-xs text-[var(--text-tertiary)]">One reading every 30 seconds · updates every 30 seconds</p>
        </div>
        <span className="text-xs text-[var(--text-tertiary)]">{data.length} samples</span>
      </div>

      <div className="grid min-w-0 lg:grid-cols-[180px_minmax(0,1fr)]">
        <div className="grid grid-cols-3 border-b border-[var(--border-soft)] lg:grid-cols-1 lg:border-r lg:border-b-0">
          {SERIES.map((series) => {
            const value = latest?.[series.key];
            return (
              <div key={series.key} className="flex min-w-0 items-center gap-2 border-r border-[var(--border-soft)] px-3 py-4 last:border-r-0 lg:border-r-0 lg:border-b lg:px-5 lg:last:border-b-0">
                <span className="grid size-8 shrink-0 place-items-center rounded-full text-sm" style={{ color: series.color, backgroundColor: `${series.color}18` }} aria-hidden="true">
                  {series.icon}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] text-[var(--text-tertiary)] sm:text-xs">{series.label}</p>
                  <p className="truncate text-sm font-bold tabular-nums text-[var(--text-primary)] sm:text-base">
                    {typeof value === 'number' ? value.toFixed(1) : '—'} <span className="text-[10px] font-medium text-[var(--text-tertiary)] sm:text-xs">{series.unit}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-[280px] min-w-0 px-1 py-4 sm:h-[340px] sm:px-4">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
              <CartesianGrid stroke="var(--border-soft)" strokeDasharray="3 5" vertical={false} />
              <XAxis dataKey="timestamp" axisLine={false} tickLine={false} minTickGap={36} tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} />
              <YAxis yAxisId="temperature" hide domain={['dataMin - 3', 'dataMax + 3']} />
              <YAxis yAxisId="humidity" hide domain={[0, 100]} />
              <YAxis yAxisId="co2" hide domain={[0, 'dataMax + 300']} />
              <Tooltip
                contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 13 }}
                labelStyle={{ color: 'var(--text-tertiary)' }}
                formatter={(value, name) => {
                  const series = SERIES.find((item) => item.key === name);
                  return [`${Number(value).toFixed(1)} ${series?.unit ?? ''}`, series?.label ?? name];
                }}
              />
              {SERIES.map((series) => (
                <Line key={series.key} yAxisId={series.key.replace('avg', '').toLowerCase()} type="monotone" dataKey={series.key} stroke={series.color} strokeWidth={2.25} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

export default function RealtimeChart({ selectedMc }: { selectedMc: string }) {
  return <RollingChart key={selectedMc} selectedMc={selectedMc} />;
}
