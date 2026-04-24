import React from 'react';
import { NodeProps } from 'reactflow';
import { CheckSquare } from 'lucide-react';
import { TaskNodeData } from '../../types/workflow';
import { NodeWrapper } from './NodeWrapper';

export const TaskNode: React.FC<NodeProps<TaskNodeData>> = ({ id, data }) => {
  return (
    <NodeWrapper
      id={id}
      type="Task"
      title={data.title || 'Human Task'}
      icon={CheckSquare}
      color="#3b82f6" // Blue
    >
      {data.assignee && (
        <div className="mt-1 flex justify-between items-center text-xs">
          <span className="text-zinc-500">Assignee:</span>
          <span className="text-zinc-300 bg-zinc-800 px-2 py-0.5 rounded">{data.assignee}</span>
        </div>
      )}
    </NodeWrapper>
  );
};
