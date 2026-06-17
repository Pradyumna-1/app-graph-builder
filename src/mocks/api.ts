import type { App, GraphData } from '@/types';
import type { Node, Edge } from '@xyflow/react';
import type { NodeData } from '@/types';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const mockApps: App[] = [
  { id: 'supertokens-golang', name: 'supertokens-golang', color: '#7C3AED', icon: '⚡' },
  { id: 'supertokens-java', name: 'supertokens-java', color: '#6366F1', icon: '⚙️' },
  { id: 'supertokens-python', name: 'supertokens-python', color: '#EF4444', icon: '🚀' },
  { id: 'supertokens-ruby', name: 'supertokens-ruby', color: '#8B5CF6', icon: '📦' },
  { id: 'supertokens-go', name: 'supertokens-go', color: '#A78BFA', icon: '🧩' },
];

const makeGraph = (appId: string): GraphData => {
  const graphs: Record<string, GraphData> = {
    'supertokens-golang': {
      nodes: [
        {
          id: 'api',
          type: 'serviceNode',
          position: { x: 100, y: 100 },
          data: {
            label: 'API Gateway',
            status: 'Healthy',
            sliderValue: 42,
            cpuUsage: 0.02,
            memoryGB: 0.05,
            diskGB: 10.0,
            region: 1,
            costPerHr: '$0.03/HR',
            provider: 'aws',
            nodeType: 'service',
          } as NodeData,
        },
        {
          id: 'postgres',
          type: 'serviceNode',
          position: { x: 550, y: 80 },
          data: {
            label: 'Postgres',
            status: 'Healthy',
            sliderValue: 65,
            cpuUsage: 0.02,
            memoryGB: 0.05,
            diskGB: 10.0,
            region: 1,
            costPerHr: '$0.03/HR',
            provider: 'aws',
            nodeType: 'database',
            dbType: 'postgres',
          } as NodeData,
        },
        {
          id: 'redis',
          type: 'serviceNode',
          position: { x: 130, y: 380 },
          data: {
            label: 'Redis',
            status: 'Down',
            sliderValue: 28,
            cpuUsage: 0.02,
            memoryGB: 0.05,
            diskGB: 10.0,
            region: 1,
            costPerHr: '$0.03/HR',
            provider: 'aws',
            nodeType: 'database',
            dbType: 'redis',
          } as NodeData,
        },
        {
          id: 'mongodb',
          type: 'serviceNode',
          position: { x: 600, y: 400 },
          data: {
            label: 'Mongodb',
            status: 'Down',
            sliderValue: 80,
            cpuUsage: 0.02,
            memoryGB: 0.05,
            diskGB: 10.0,
            region: 1,
            costPerHr: '$0.03/HR',
            provider: 'aws',
            nodeType: 'database',
            dbType: 'mongodb',
          } as NodeData,
        },
      ] as Node<NodeData>[],
      edges: [
        { id: 'e1', source: 'api', target: 'postgres', animated: true },
        { id: 'e2', source: 'api', target: 'redis', animated: true },
        { id: 'e3', source: 'postgres', target: 'mongodb', animated: false },
      ] as Edge[],
    },
    'supertokens-java': {
      nodes: [
        {
          id: 'svc-a',
          type: 'serviceNode',
          position: { x: 80, y: 120 },
          data: {
            label: 'Auth Service',
            status: 'Healthy',
            sliderValue: 55,
            cpuUsage: 0.04,
            memoryGB: 0.12,
            diskGB: 5.0,
            region: 2,
            costPerHr: '$0.05/HR',
            provider: 'gcp',
            nodeType: 'service',
          } as NodeData,
        },
        {
          id: 'svc-b',
          type: 'serviceNode',
          position: { x: 480, y: 120 },
          data: {
            label: 'Token Store',
            status: 'Degraded',
            sliderValue: 30,
            cpuUsage: 0.08,
            memoryGB: 0.20,
            diskGB: 8.0,
            region: 2,
            costPerHr: '$0.05/HR',
            provider: 'gcp',
            nodeType: 'database',
            dbType: 'redis',
          } as NodeData,
        },
        {
          id: 'svc-c',
          type: 'serviceNode',
          position: { x: 280, y: 340 },
          data: {
            label: 'User DB',
            status: 'Healthy',
            sliderValue: 70,
            cpuUsage: 0.03,
            memoryGB: 0.08,
            diskGB: 20.0,
            region: 2,
            costPerHr: '$0.05/HR',
            provider: 'gcp',
            nodeType: 'database',
            dbType: 'postgres',
          } as NodeData,
        },
      ] as Node<NodeData>[],
      edges: [
        { id: 'e1', source: 'svc-a', target: 'svc-b', animated: true },
        { id: 'e2', source: 'svc-a', target: 'svc-c', animated: true },
      ] as Edge[],
    },
  };

  return graphs[appId] ?? graphs['supertokens-golang'];
};

let shouldError = false;
export const toggleError = () => { shouldError = !shouldError; };

export async function fetchApps(): Promise<App[]> {
  await delay(400);
  if (shouldError) throw new Error('Failed to fetch apps');
  return mockApps;
}

export async function fetchGraph(appId: string): Promise<GraphData> {
  await delay(600);
  if (shouldError) throw new Error('Failed to fetch graph');
  return makeGraph(appId);
}
