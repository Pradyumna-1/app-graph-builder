import { cn } from '@/components/ui/utils';

const NAV_ITEMS = [
  { icon: '⬡', label: 'GitHub', active: false },
  { icon: '🐘', label: 'Postgres', active: false },
  { icon: '🔴', label: 'Redis', active: false },
  { icon: '🌿', label: 'MongoDB', active: false },
  { icon: '📦', label: 'Packages', active: false },
  { icon: '▦', label: 'Dashboard', active: false },
  { icon: '⬡', label: 'Network', active: false },
];

export function LeftRail() {
  return (
    <aside className="hidden lg:flex w-14 bg-zinc-950 border-r border-zinc-800/60 flex-col items-center py-4 gap-2 shrink-0">
      {NAV_ITEMS.map(({ icon, label, active }) => (
        <button
          key={label}
          title={label}
          className={cn(
            'w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-colors',
            active
              ? 'bg-zinc-700 text-zinc-100'
              : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
          )}
        >
          {icon}
        </button>
      ))}
    </aside>
  );
}
