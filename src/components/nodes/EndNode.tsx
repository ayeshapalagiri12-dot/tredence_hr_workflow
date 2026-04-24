import React from 'react';
import { NodeProps } from 'reactflow';
import { Flag } from 'lucide-react';
import { EndNodeData } from '../../types/workflow';
import { NodeWrapper } from './NodeWrapper';

export const EndNode: React.FC<NodeProps<EndNodeData>> = ({ id, data }) => {
  return (
    <NodeWrapper
      id={id}
      type="End"
      title={data.title || 'End Workflow'}
      icon={Flag}
      color="#ef4444" // Red
      hasOutput={false}
    >
       {data.endMessage && (
        <div className="mt-1 text-xs text-zinc-400 truncate">{data.endMessage}</div>
      )}
    </NodeWrapper>
  );
};
