import React from 'react';
import { NodeProps } from 'reactflow';
import { Bot } from 'lucide-react';
import { AutomatedNodeData } from '../../types/workflow';
import { NodeWrapper } from './NodeWrapper';

export const AutomatedNode: React.FC<NodeProps<AutomatedNodeData>> = ({ id, data }) => {
  return (
    <NodeWrapper
      id={id}
      type="Automated"
      title={data.title || 'System Action'}
      icon={Bot}
      color="#8b5cf6" // Violet
    >
      {data.actionId ? (
        <div className="mt-1 flex justify-between items-center text-xs">
          <span className="text-zinc-500">Action:</span>
          <span className="text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded truncate max-w-[120px]">{data.actionId}</span>
        </div>
      ) : (
        <div className="mt-1 text-xs text-zinc-500 italic">No action selected</div>
      )}
    </NodeWrapper>
  );
};
