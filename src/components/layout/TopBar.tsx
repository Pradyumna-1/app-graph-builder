import { ChevronUp, MoreHorizontal, Share2, Moon, Sun, Plus, PanelRight, AlertTriangle } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useQueryClient } from '@tanstack/react-query';
import { toggleError } from '@/mocks/api';

interface TopBarProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function TopBar({ isDark, onToggleDark }: TopBarProps) {
  const { selectedAppId, isMobilePanelOpen, setMobilePanelOpen, isErrorSimulated, toggleErrorSimulation } = useUIStore();
  const qc = useQueryClient();

  const handleToggleError = () => {
    toggleError();
    toggleErrorSimulation();
    void qc.invalidateQueries();
  };

  const handleFitView = () => {
    const btn = document.querySelector('.react-flow__controls-fitview') as HTMLButtonElement | null;
    btn?.click();
  };

  // Use custom event — clean, no window hacks
  const handleAddNode = () => {
    window.dispatchEvent(new Event('graph:addNode'));
  };

  return (
    <header className="h-14 bg-zinc-950 border-b border-zinc-800/60 flex items-center justify-between px-4 shrink-0 z-20">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0">
          <span className="text-zinc-900 font-bold text-sm">◈</span>
        </div>
        <div className="flex items-center gap-2 bg-zinc-800/80 border border-zinc-700/50 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-zinc-700/60 transition-colors">
          <div className="w-5 h-5 rounded-md bg-violet-600 flex items-center justify-center text-xs">⚡</div>
          <span className="text-sm text-zinc-200 font-medium max-w-[160px] truncate">{selectedAppId}</span>
          <ChevronUp size={14} className="text-zinc-400" />
          <MoreHorizontal size={14} className="text-zinc-400" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleAddNode}
          className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/50 px-3 py-1.5 rounded-lg transition-colors"
        >
          <Plus size={13} />
          Add Node
        </button>

        <button
          onClick={handleFitView}
          className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/50 px-3 py-1.5 rounded-lg transition-colors"
        >
          Fit View
        </button>

        <button
          onClick={handleToggleError}
          className={`hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${
            isErrorSimulated
              ? 'bg-red-950/60 text-red-400 border-red-500/40 hover:bg-red-900/40'
              : 'bg-zinc-800 text-zinc-400 border-zinc-700/50 hover:bg-zinc-700'
          }`}
        >
          <AlertTriangle size={13} />
          {isErrorSimulated ? 'Error ON' : 'Simulate Error'}
        </button>

        <button
          onClick={() => setMobilePanelOpen(!isMobilePanelOpen)}
          className="lg:hidden text-zinc-400 hover:text-zinc-200 p-2 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <PanelRight size={18} />
        </button>

        <div className="w-px h-6 bg-zinc-700/50 hidden sm:block" />

        <button className="text-zinc-400 hover:text-zinc-200 p-2 rounded-lg hover:bg-zinc-800 transition-colors">
          <Share2 size={16} />
        </button>

        <button
          onClick={onToggleDark}
          className="text-zinc-400 hover:text-zinc-200 p-2 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          {isDark ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 border-2 border-zinc-700 cursor-pointer" />
      </div>
    </header>
  );
}
