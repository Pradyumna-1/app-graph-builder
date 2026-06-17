import { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  type Node,
  type NodeTypes,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ServiceNode } from './ServiceNode';
import { useUIStore } from '@/store/uiStore';
import { useGraph } from '@/hooks/useData';
import type { NodeData } from '@/types';

const nodeTypes: NodeTypes = { serviceNode: ServiceNode };

export function GraphCanvas() {
  const {
    selectedAppId,
    selectedNodeId,
    setSelectedNodeId,
    nodes,
    edges,
    setGraph,
    onNodesChange,
    onEdgesChange,
    onConnect,
    deleteSelectedNode,
    addNode,
  } = useUIStore();

  const { data: graphData, isLoading, isError } = useGraph(selectedAppId);

  // Load graph data into store when it arrives
  useEffect(() => {
    if (graphData) {
      setGraph(graphData.nodes as Node<NodeData>[], graphData.edges);
    }
  }, [graphData, setGraph]);

  // Delete key handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeId) {
        // Don't fire when typing in an input
        const tag = (e.target as HTMLElement).tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        deleteSelectedNode();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedNodeId, deleteSelectedNode]);

  const handleNodesChange = useCallback(
    (changes: NodeChange<Node<NodeData>>[]) => onNodesChange(changes),
    [onNodesChange]
  );

  const handleEdgesChange = useCallback(
    (changes: EdgeChange[]) => onEdgesChange(changes),
    [onEdgesChange]
  );

  const handleConnect = useCallback(
    (connection: Connection) => onConnect(connection),
    [onConnect]
  );

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => setSelectedNodeId(node.id),
    [setSelectedNodeId]
  );

  const handlePaneClick = useCallback(
    () => setSelectedNodeId(null),
    [setSelectedNodeId]
  );

  const handleAddNode = useCallback(() => {
    const id = `node-${Date.now()}`;
    addNode({
      id,
      type: 'serviceNode',
      position: { x: Math.random() * 400 + 80, y: Math.random() * 300 + 80 },
      data: {
        label: 'New Service',
        status: 'Healthy',
        sliderValue: 50,
        cpuUsage: 0.01,
        memoryGB: 0.05,
        diskGB: 5.0,
        region: 1,
        costPerHr: '$0.02/HR',
        provider: 'aws',
        nodeType: 'service',
      },
    });
  }, [addNode]);

  // Expose addNode for TopBar without window hack — via a custom event
  useEffect(() => {
    const handler = () => handleAddNode();
    window.addEventListener('graph:addNode', handler);
    return () => window.removeEventListener('graph:addNode', handler);
  }, [handleAddNode]);

  // Mark selected node visually
  const styledNodes = nodes.map((n) => ({ ...n, selected: n.id === selectedNodeId }));

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-zinc-400 text-sm">Loading graph…</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex-1 flex items-center justify-center bg-zinc-950">
        <div className="text-center">
          <div className="text-red-400 text-4xl mb-3">⚠</div>
          <p className="text-zinc-300 font-medium">Failed to load graph</p>
          <p className="text-zinc-500 text-sm mt-1">Disable error simulation to retry</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative">
      <ReactFlow
        nodes={styledNodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={handleConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        deleteKeyCode={null}
        className="bg-zinc-950"
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1.5} color="#3f3f46" />
        <Controls className="[&>button]:bg-zinc-800 [&>button]:border-zinc-700 [&>button]:text-zinc-300 [&>button:hover]:bg-zinc-700" />
        <MiniMap className="!bg-zinc-900 !border-zinc-700" nodeColor="#7c3aed" maskColor="rgba(0,0,0,0.5)" />
      </ReactFlow>
    </div>
  );
}
