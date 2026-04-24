import { Node, Edge } from 'reactflow';

export type NodeType = 'startNode' | 'taskNode' | 'approvalNode' | 'automatedNode' | 'endNode';

export interface BaseNodeData {
  title: string;
  type: NodeType;
  [key: string]: any;
}

export interface StartNodeData extends BaseNodeData {
  type: 'startNode';
  metadata?: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  type: 'taskNode';
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  type: 'approvalNode';
  approverRole?: string;
  autoApproveThreshold?: number;
}

export interface AutomatedNodeData extends BaseNodeData {
  type: 'automatedNode';
  actionId?: string;
  actionParams?: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  type: 'endNode';
  endMessage?: string;
  isSummary?: boolean;
}

export type WorkflowNodeData = StartNodeData | TaskNodeData | ApprovalNodeData | AutomatedNodeData | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;

export interface WorkflowDefinition {
  nodes: WorkflowNode[];
  edges: Edge[];
}

export interface MockAction {
  id: string;
  label: string;
  params: string[];
}
