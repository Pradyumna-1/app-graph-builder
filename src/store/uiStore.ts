import { create } from 'zustand';
import type { Node, Edge, NodeChange, EdgeChange, Connection } from '@xyflow/react';
import { applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import type { NodeData } from '@/types';

interface UIStore {
  // UI state
  selectedAppId: string;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: string;
  isErrorSimulated: boolean;

  // Graph state — single source of truth
  nodes: Node<NodeData>[];
  edges: Edge[];

  // UI actions
  setSelectedAppId: (id: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setMobilePanelOpen: (open: boolean) => void;
  setActiveInspectorTab: (tab: string) => void;
  toggleErrorSimulation: () => void;

  // Graph actions
  setGraph: (nodes: Node<NodeData>[], edges: Edge[]) => void;
  onNodesChange: (changes: NodeChange<Node<NodeData>>[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  updateNodeData: (id: string, data: Partial<NodeData>) => void;
  deleteSelectedNode: () => void;
  addNode: (node: Node<NodeData>) => void;
}

export const useUIStore = create<UIStore>((set, get) => ({
  selectedAppId: 'supertokens-golang',
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  isErrorSimulated: false,
  nodes: [],
  edges: [],

  setSelectedAppId: (id) => set({ selectedAppId: id, selectedNodeId: null, nodes: [], edges: [] }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setMobilePanelOpen: (open) => set({ isMobilePanelOpen: open }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
  toggleErrorSimulation: () => set((s) => ({ isErrorSimulated: !s.isErrorSimulated })),

  setGraph: (nodes, edges) => set({ nodes, edges }),

  onNodesChange: (changes) =>
    set((s) => ({ nodes: applyNodeChanges(changes, s.nodes) })),

  onEdgesChange: (changes) =>
    set((s) => ({ edges: applyEdgeChanges(changes, s.edges) })),

  onConnect: (connection) =>
    set((s) => ({ edges: addEdge({ ...connection, animated: true }, s.edges) })),

  updateNodeData: (id, data) =>
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n
      ),
    })),

  deleteSelectedNode: () => {
    const { selectedNodeId } = get();
    if (!selectedNodeId) return;
    set((s) => ({
      nodes: s.nodes.filter((n) => n.id !== selectedNodeId),
      edges: s.edges.filter(
        (e) => e.source !== selectedNodeId && e.target !== selectedNodeId
      ),
      selectedNodeId: null,
    }));
  },

  addNode: (node) => set((s) => ({ nodes: [...s.nodes, node] })),
}));
