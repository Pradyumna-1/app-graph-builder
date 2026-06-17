import { useState } from 'react';
import { Search, Plus, ChevronRight } from 'lucide-react';
import { useApps } from '@/hooks/useData';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/components/ui/utils';

export function AppList() {
  const { data: apps, isLoading, isError } = useApps();
  const { selectedAppId, setSelectedAppId } = useUIStore();
  const [search, setSearch] = useState('');

  const APP_COLORS: Record<string, string> = {
    'supertokens-golang': 'bg-violet-600',
    'supertokens-java': 'bg-indigo-600',
    'supertokens-python': 'bg-red-600',
    'supertokens-ruby': 'bg-purple-600',
    'supertokens-go': 'bg-violet-400',
  };

  const filtered = apps?.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="border-b border-zinc-800/60 shrink-0">
      <div className="px-4 pt-4 pb-3">
        <h2 className="text-sm font-semibold text-zinc-200 mb-3">Application</h2>
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search…"
              className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-300 placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60 transition-colors"
            />
          </div>
          <button className="w-7 h-7 bg-violet-600 hover:bg-violet-500 rounded-lg flex items-center justify-center transition-colors">
            <Plus size={14} className="text-white" />
          </button>
        </div>
      </div>

      <div className="px-2 pb-3 max-h-[260px] overflow-y-auto">
        {isLoading && (
          <div className="space-y-1 px-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-9 bg-zinc-800/50 rounded-lg animate-pulse" />
            ))}
          </div>
        )}
        {isError && (
          <p className="text-xs text-red-400 px-2 py-2">Failed to load apps</p>
        )}
        {filtered?.map((app) => (
          <button
            key={app.id}
            onClick={() => setSelectedAppId(app.id)}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors text-sm',
              selectedAppId === app.id
                ? 'bg-zinc-700/60 text-zinc-100'
                : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
            )}
          >
            <div className={cn('w-6 h-6 rounded-md flex items-center justify-center text-xs shrink-0', APP_COLORS[app.id] ?? 'bg-zinc-600')}>
              {app.icon}
            </div>
            <span className="flex-1 truncate font-medium">{app.name}</span>
            <ChevronRight size={13} className="text-zinc-600 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
