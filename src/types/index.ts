export type AppStatus = 'Healthy' | 'Degraded' | 'Down';

export interface App {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface NodeData {
  label: string;
  status: AppStatus;
  description?: string;
  sliderValue: number;
  cpuUsage: number;
  memoryGB: number;
  diskGB: number;
  region: number;
  costPerHr: string;
  provider: 'aws' | 'gcp' | 'azure';
  nodeType: 'service' | 'database';
  dbType?: 'postgres' | 'redis' | 'mongodb' | 'mysql';
  [key: string]: unknown;
}

export interface GraphData {
  nodes: import('@xyflow/react').Node<NodeData>[];
  edges: import('@xyflow/react').Edge[];
}
