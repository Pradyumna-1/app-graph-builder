import { useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { TopBar } from '@/components/layout/TopBar';
import { LeftRail } from '@/components/layout/LeftRail';
import { GraphCanvas } from '@/components/canvas/GraphCanvas';
import { RightPanel } from '@/components/inspector/RightPanel';

function AppInner() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={`h-screen flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden ${isDark ? 'dark' : ''}`}>
      <TopBar isDark={isDark} onToggleDark={() => setIsDark(!isDark)} />
      <div className="flex flex-1 overflow-hidden">
        <LeftRail />
        <main className="flex-1 overflow-hidden flex">
          <GraphCanvas />
        </main>
        <RightPanel />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppInner />
    </ReactFlowProvider>
  );
}
