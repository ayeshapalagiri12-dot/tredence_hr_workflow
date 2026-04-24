import { MockAction, WorkflowDefinition } from '../types/workflow';

const MOCK_ACTIONS: MockAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'slack_notification', label: 'Slack Notification', params: ['channel', 'message'] },
  { id: 'webhook', label: 'Trigger Webhook', params: ['url', 'payload'] },
];

export const fetchAutomations = async (): Promise<MockAction[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_ACTIONS);
    }, 500);
  });
};

export interface SimulationResult {
  success: boolean;
  logs: string[];
  errors: string[];
}

export const simulateWorkflow = async (workflow: WorkflowDefinition): Promise<SimulationResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const logs: string[] = [];
      const errors: string[] = [];

      const { nodes, edges } = workflow;

      if (nodes.length === 0) {
        errors.push("Workflow is empty. Add a Start Node.");
        return resolve({ success: false, logs, errors });
      }

      // Find start node
      const startNodes = nodes.filter(n => n.data.type === 'startNode');
      if (startNodes.length === 0) {
        errors.push("Missing Start Node. Workflow must begin with a Start Node.");
        return resolve({ success: false, logs, errors });
      }
      if (startNodes.length > 1) {
        errors.push("Multiple Start Nodes found. Workflow can only have one Start Node.");
        return resolve({ success: false, logs, errors });
      }

      const startNode = startNodes[0];
      logs.push(`[Workflow Started] - ${startNode.data.title || 'Start'}`);

      // Basic traversal simulation
      let currentNodeId = startNode.id;
      const visited = new Set<string>();

      while (currentNodeId) {
        if (visited.has(currentNodeId)) {
          errors.push(`Cycle detected at node ID: ${currentNodeId}`);
          break;
        }
        visited.add(currentNodeId);

        const node = nodes.find(n => n.id === currentNodeId);
        if (!node) {
          errors.push(`Node not found ID: ${currentNodeId}`);
          break;
        }

        if (node.data.type !== 'startNode') {
           logs.push(`[Executing ${node.data.type}] - ${node.data.title || 'Unnamed'}`);
        }

        if (node.data.type === 'endNode') {
          logs.push(`[Workflow Completed] - ${node.data.title || 'End'}`);
          break;
        }

        // Find outgoing edges
        const outgoingEdges = edges.filter(e => e.source === currentNodeId);
        
        if (outgoingEdges.length === 0) {
           if ((node.data.type as string) !== 'endNode') {
             errors.push(`Workflow reached a dead end at '${node.data.title || node.id}'. Missing connection to End Node.`);
           }
           break;
        } else if (outgoingEdges.length > 1) {
           // For simplicity in this prototype, assume linear or first-path execution
           logs.push(`[Branching] taking first path from ${node.data.title || node.id}`);
        }

        currentNodeId = outgoingEdges[0].target;
      }

      resolve({
        success: errors.length === 0,
        logs,
        errors,
      });

    }, 800);
  });
};
