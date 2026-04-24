import React, { useRef, useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import { useWorkflowStore } from '../../store/useWorkflowStore';
import { nodeTypes } from '../nodes';
import { NodeType, WorkflowNode } from '../../types/workflow';

const WorkflowCanvasCore: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNodeId,
  } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();

      if (!reactFlowBounds) return;

      // Simplistic position calculation since useReactFlow hook is needed for precise projection.
      // But we can approximate.
      const position = {
        x: event.clientX - reactFlowBounds.left - 100, // offset
        y: event.clientY - reactFlowBounds.top - 20,
      };

      const newNode: WorkflowNode = {
        id: `${type}-${uuidv4()}`,
        type,
        position,
        data: {
          title: `New ${type.replace('Node', '')}`,
          type,
        } as any,
      };

      addNode(newNode);
    },
    [addNode]
  );

  return (
    <div className="flex-1 h-full w-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={(instance) => {
           // We could store the instance in a ref if needed for projected coords
        }}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onPaneClick={() => setSelectedNodeId(null)}
        nodeTypes={nodeTypes}
        fitView
        className="bg-zinc-950"
      >
        <Background color="#3f3f46" gap={16} size={1} />
        <Controls className="bg-zinc-900 border-zinc-800 fill-zinc-400" />
        <MiniMap 
          nodeColor={(node) => {
            switch (node.type) {
              case 'startNode': return '#10b981';
              case 'taskNode': return '#3b82f6';
              case 'approvalNode': return '#f59e0b';
              case 'automatedNode': return '#8b5cf6';
              case 'endNode': return '#ef4444';
              default: return '#71717a';
            }
          }}
          maskColor="rgba(9, 9, 11, 0.7)"
          className="bg-zinc-900 border-zinc-800"
        />
      </ReactFlow>
    </div>
  );
};

export const WorkflowCanvas: React.FC = () => {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasCore />
    </ReactFlowProvider>
  );
};
