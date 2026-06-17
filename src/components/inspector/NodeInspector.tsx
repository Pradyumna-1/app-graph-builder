import { useCallback } from 'react';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/components/ui/utils';
import type { NodeData, AppStatus } from '@/types';

const TABS = [
  { id: 'config', label: 'Config' },
  { id: 'runtime', label: 'Runtime' },
] as const;

const STATUS_OPTS: AppStatus[] = ['Healthy', 'Degraded', 'Down'];

const STATUS_COLORS: Record<AppStatus, string> = {
  Healthy: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Degraded: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Down: 'bg-red-500/20 text-red-400 border-red-500/30',
};

interface NodeInspectorProps {
  node: { id: string; data: NodeData } | null;
  onUpdateNode: (id: string, data: Partial<NodeData>) => void;
}

export function NodeInspector({ node, onUpdateNode }: NodeInspectorProps) {
  const { activeInspectorTab, setActiveInspectorTab } = useUIStore();

  const update = useCallback(
    (patch: Partial<NodeData>) => {
      if (node) onUpdateNode(node.id, patch);
    },
    [node, onUpdateNode]
  );

  if (!node) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <div className="w-12 h-12 rounded-xl bg-zinc-800/60 flex items-center justify-center mb-3 text-2xl">🔍</div>
        <p className="text-zinc-400 text-sm font-medium">No node selected</p>
        <p className="text-zinc-600 text-xs mt-1">Click a node in the canvas to inspect it</p>
      </div>
    );
  }

  const d = node.data;

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-zinc-800/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Node Inspector</span>
          <span className={cn('text-xs px-2 py-0.5 rounded-full border font-medium', STATUS_COLORS[d.status])}>
            {d.status}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-zinc-100">{d.label}</h3>
        <p className="text-xs text-zinc-500 mt-0.5">ID: {node.id}</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-800/60">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveInspectorTab(tab.id)}
            className={cn(
              'flex-1 text-xs py-2.5 font-medium transition-colors',
              activeInspectorTab === tab.id
                ? 'text-violet-400 border-b-2 border-violet-500'
                : 'text-zinc-500 hover:text-zinc-300'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-5">
        {activeInspectorTab === 'config' && (
          <>
            {/* Name */}
            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-1.5">Node Name</label>
              <input
                value={d.label}
                onChange={(e) => update({ label: e.target.value })}
                className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-violet-500/60 transition-colors"
              />
            </div>

            {/* Status */}
            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-2">Status</label>
              <div className="flex gap-2">
                {STATUS_OPTS.map((s) => (
                  <button
                    key={s}
                    onClick={() => update({ status: s })}
                    className={cn(
                      'flex-1 text-xs py-1.5 rounded-lg border font-medium transition-colors',
                      d.status === s ? STATUS_COLORS[s] : 'border-zinc-700/50 text-zinc-500 hover:text-zinc-300'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-1.5">Description</label>
              <textarea
                value={d.description ?? ''}
                onChange={(e) => update({ description: e.target.value })}
                rows={3}
                placeholder="Optional description…"
                className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-3 py-2 text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500/60 transition-colors resize-none"
              />
            </div>

            {/* Cost */}
            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-1.5">Cost per Hour</label>
              <input
                value={d.costPerHr}
                onChange={(e) => update({ costPerHr: e.target.value })}
                className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-violet-500/60 transition-colors font-mono"
              />
            </div>
          </>
        )}

        {activeInspectorTab === 'runtime' && (
          <>
            {/* Synced Slider + Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-zinc-400 font-medium">CPU Usage</label>
                <span className="text-xs text-zinc-500">{d.sliderValue}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={d.sliderValue}
                onChange={(e) => update({ sliderValue: Number(e.target.value) })}
                className="w-full h-1.5 rounded-full appearance-none bg-zinc-700 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-500 [&::-webkit-slider-thumb]:cursor-pointer mb-2"
                style={{
                  background: `linear-gradient(to right, #7c3aed ${d.sliderValue}%, #3f3f46 ${d.sliderValue}%)`
                }}
              />
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500">0</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={d.sliderValue}
                  onChange={(e) => {
                    const v = Math.min(100, Math.max(0, Number(e.target.value)));
                    update({ sliderValue: v });
                  }}
                  className="flex-1 bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-3 py-1.5 text-sm text-zinc-200 focus:outline-none focus:border-violet-500/60 text-center font-mono transition-colors"
                />
                <span className="text-xs text-zinc-500">100</span>
              </div>
            </div>

            {/* Runtime metrics */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Memory (GB)', key: 'memoryGB' as keyof NodeData },
                { label: 'Disk (GB)', key: 'diskGB' as keyof NodeData },
                { label: 'CPU', key: 'cpuUsage' as keyof NodeData },
                { label: 'Region', key: 'region' as keyof NodeData },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="text-xs text-zinc-400 font-medium block mb-1">{label}</label>
                  <input
                    type="number"
                    value={d[key] as number}
                    onChange={(e) => update({ [key]: Number(e.target.value) })}
                    className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-2 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-violet-500/60 font-mono transition-colors"
                  />
                </div>
              ))}
            </div>

            {/* Provider */}
            <div>
              <label className="text-xs text-zinc-400 font-medium block mb-2">Provider</label>
              <div className="flex gap-2">
                {(['aws', 'gcp', 'azure'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => update({ provider: p })}
                    className={cn(
                      'flex-1 text-xs py-1.5 rounded-lg border font-medium uppercase transition-colors',
                      d.provider === p
                        ? 'bg-violet-600/20 text-violet-400 border-violet-500/40'
                        : 'border-zinc-700/50 text-zinc-500 hover:text-zinc-300'
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
