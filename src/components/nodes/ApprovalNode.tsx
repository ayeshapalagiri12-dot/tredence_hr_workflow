import React from 'react';
import { NodeProps } from 'reactflow';
import { ShieldCheck } from 'lucide-react';
import { ApprovalNodeData } from '../../types/workflow';
import { NodeWrapper } from './NodeWrapper';

export const ApprovalNode: React.FC<NodeProps<ApprovalNodeData>> = ({ id, data }) => {
  return (
    <NodeWrapper
      id={id}
      type="Approval"
      title={data.title || 'Approval Step'}
      icon={ShieldCheck}
      color="#f59e0b" // Amber
    >
      {data.approverRole && (
        <div className="mt-1 flex justify-between items-center text-xs">
          <span className="text-zinc-500">Role:</span>
          <span className="text-amber-500/80 bg-amber-500/10 px-2 py-0.5 rounded font-medium">{data.approverRole}</span>
        </div>
      )}
    </NodeWrapper>
  );
};
