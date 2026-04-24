import React from 'react';
import { NodeProps } from 'reactflow';
import { Play } from 'lucide-react';
import { StartNodeData } from '../../types/workflow';
import { NodeWrapper } from './NodeWrapper';

export const StartNode: React.FC<NodeProps<StartNodeData>> = ({ id, data }) => {
  return (
    <NodeWrapper
      id={id}
      type="Start"
      title={data.title || 'Start Workflow'}
      icon={Play}
      color="#10b981" // Emerald
      hasInput={false}
    >
      <div className="text-xs text-zinc-400">Entry point for the process</div>
    </NodeWrapper>
  );
};
