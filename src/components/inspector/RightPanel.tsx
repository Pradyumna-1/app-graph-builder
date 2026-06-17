import { useUIStore } from '@/store/uiStore';
import { AppList } from './AppList';
import { NodeInspector } from './NodeInspector';
import { X } from 'lucide-react';
import { cn } from '@/components/ui/utils';

export function RightPanel() {
  const { isMobilePanelOpen, setMobilePanelOpen, selectedNodeId, nodes, updateNodeData } = useUIStore();

  const selectedNode = selectedNodeId
    ? nodes.find((n) => n.id === selectedNodeId) ?? null
    : null;

  return (
    <>
      {/* Mobile overlay */}
      {isMobilePanelOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30 backdrop-blur-sm"
          onClick={() => setMobilePanelOpen(false)}
        />
      )}

      <aside
        className={cn(
          'w-72 bg-zinc-950 border-l border-zinc-800/60 flex flex-col shrink-0',
          'fixed right-0 top-0 h-full z-40 transition-transform duration-300',
          'lg:relative lg:translate-x-0',
          isMobilePanelOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        )}
      >
        {/* Mobile close button */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-zinc-800/60">
          <span className="text-sm font-semibold text-zinc-200">Panel</span>
          <button
            onClick={() => setMobilePanelOpen(false)}
            className="text-zinc-400 hover:text-zinc-200 p-1 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <AppList />
        <NodeInspector
          node={selectedNode ? { id: selectedNode.id, data: selectedNode.data } : null}
          onUpdateNode={updateNodeData}
        />
      </aside>
    </>
  );
}
