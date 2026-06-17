import { memo } from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import type { NodeData } from '@/types';
import { cn } from '@/components/ui/utils';
import { Settings } from 'lucide-react';

const DB_ICONS: Record<string, string> = {
  postgres: '🐘',
  redis: '🔴',
  mongodb: '🌿',
  mysql: '🐬',
};

const STATUS_CONFIG = {
  Healthy: { label: 'Success', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/60', dot: 'bg-emerald-400' },
  Degraded: { label: 'Degraded', color: 'text-amber-400 border-amber-500/40 bg-amber-950/60', dot: 'bg-amber-400' },
  Down: { label: 'Error', color: 'text-red-400 border-red-500/40 bg-red-950/60', dot: 'bg-red-400' },
};

const METRIC_TABS = ['CPU', 'Memory', 'Disk', 'Region'] as const;

const SliderBar = ({ value }: { value: number }) => {
  const pct = Math.min(100, Math.max(0, value * 100));
  return (
    <div className="relative h-2 rounded-full bg-zinc-700/60 overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          width: `${pct}%`,
          background: 'linear-gradient(90deg, #3b82f6 0%, #22c55e 60%, #f59e0b 85%, #ef4444 100%)',
        }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow border border-zinc-300"
        style={{ left: `calc(${pct}% - 6px)` }}
      />
    </div>
  );
};

type ServiceNodeType = Node<NodeData>;

function ServiceNodeInner({ data, selected }: NodeProps<ServiceNodeType>) {
  const statusCfg = STATUS_CONFIG[data.status] ?? STATUS_CONFIG.Healthy;
  const icon = data.nodeType === 'database' && data.dbType ? DB_ICONS[data.dbType] ?? '🗄️' : '⚡';

  return (
    <div
      className={cn(
        'relative rounded-xl border bg-zinc-900/95 backdrop-blur-sm shadow-2xl',
        'min-w-[280px] max-w-[340px] p-4 transition-all duration-150',
        selected
          ? 'border-violet-500 shadow-violet-500/20 shadow-xl'
          : 'border-zinc-700/60 hover:border-zinc-500/60'
      )}
    >
      <Handle type="target" position={Position.Top} className="!bg-violet-500 !w-2 !h-2 !border-zinc-900" />
      <Handle type="source" position={Position.Bottom} className="!bg-violet-500 !w-2 !h-2 !border-zinc-900" />

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl leading-none">{icon}</span>
          <span className="text-sm font-semibold text-zinc-100">{data.label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-emerald-400 border border-emerald-500/30 bg-emerald-950/60 px-2 py-0.5 rounded-full">
            {data.costPerHr}
          </span>
          <button className="text-zinc-400 hover:text-zinc-200 transition-colors">
            <Settings size={14} />
          </button>
        </div>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-4 gap-1 mb-3 text-center">
        <div>
          <div className="text-xs text-zinc-400 mb-0.5">CPU</div>
          <div className="text-xs font-mono text-zinc-200">{data.cpuUsage}</div>
        </div>
        <div>
          <div className="text-xs text-zinc-400 mb-0.5">Memory</div>
          <div className="text-xs font-mono text-zinc-200">{data.memoryGB} GB</div>
        </div>
        <div>
          <div className="text-xs text-zinc-400 mb-0.5">Disk</div>
          <div className="text-xs font-mono text-zinc-200">{data.diskGB} GB</div>
        </div>
        <div>
          <div className="text-xs text-zinc-400 mb-0.5">Region</div>
          <div className="text-xs font-mono text-zinc-200">{data.region}</div>
        </div>
      </div>

      {/* Metric tabs */}
      <div className="flex gap-1.5 mb-3">
        {METRIC_TABS.map((tab, i) => (
          <button
            key={tab}
            className={cn(
              'flex-1 text-xs py-1 px-1.5 rounded-lg font-medium border transition-colors',
              i === 0
                ? 'bg-zinc-100 text-zinc-900 border-zinc-100'
                : 'bg-transparent text-zinc-400 border-zinc-700/50 hover:text-zinc-200'
            )}
          >
            <span className="mr-0.5">
              {tab === 'CPU' ? '🖥️' : tab === 'Memory' ? '💾' : tab === 'Disk' ? '💿' : '🌐'}
            </span>
            {tab}
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1">
          <SliderBar value={data.sliderValue / 100} />
        </div>
        <span className="text-xs font-mono text-zinc-300 w-8 text-right">{data.cpuUsage}</span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border', statusCfg.color)}>
          <span className={cn('w-1.5 h-1.5 rounded-full', statusCfg.dot)} />
          {data.status === 'Down' ? '⚠' : '✓'} {statusCfg.label}
        </span>
        <span className="text-lg">
          {data.provider === 'aws' ? (
            <span className="text-amber-400 font-bold text-xs tracking-wide">aws ↗</span>
          ) : data.provider === 'gcp' ? (
            <span className="text-blue-400 font-bold text-xs">GCP</span>
          ) : (
            <span className="text-blue-300 font-bold text-xs">Azure</span>
          )}
        </span>
      </div>
    </div>
  );
}

export const ServiceNode = memo(ServiceNodeInner);
