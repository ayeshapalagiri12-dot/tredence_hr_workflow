import React from 'react';
import { Handle, Position, NodeResizer } from 'reactflow';
import { LucideIcon } from 'lucide-react';
import { useWorkflowStore } from '../../store/useWorkflowStore';

interface NodeWrapperProps {
  id: string;
  type: string;
  title: string;
  icon: LucideIcon;
  color: string;
  children?: React.ReactNode;
  hasInput?: boolean;
  hasOutput?: boolean;
}

export const NodeWrapper: React.FC<NodeWrapperProps> = ({
  id,
  type,
  title,
  icon: Icon,
  color,
  children,
  hasInput = true,
  hasOutput = true,
}) => {
  const { selectedNodeId, setSelectedNodeId } = useWorkflowStore();
  const isSelected = selectedNodeId === id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedNodeId(id);
  };

  return (
    <>
      <NodeResizer 
        color={color} 
        isVisible={isSelected} 
        minWidth={240} 
        minHeight={100} 
      />
      <div
        onClick={handleClick}
        className={`glass-node w-full h-full min-w-[240px] min-h-[100px] rounded-xl overflow-hidden transition-all duration-200 cursor-pointer flex flex-col ${
          isSelected ? `ring-2 ring-offset-2 ring-offset-background` : 'hover:border-[rgba(255,255,255,0.2)]'
        }`}
        style={{
          boxShadow: isSelected ? `0 0 20px -5px ${color}` : undefined,
          borderColor: isSelected ? color : undefined,
          '--tw-ring-color': color,
        } as React.CSSProperties}
      >
      {hasInput && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-5 h-5 border-2 border-zinc-800 hover:scale-125 transition-transform cursor-crosshair"
          style={{ background: color }}
        />
      )}

      <div className="flex items-center p-3 border-b border-zinc-700/50" style={{ background: `linear-gradient(90deg, ${color}22 0%, transparent 100%)` }}>
        <div className="p-1.5 rounded-lg mr-3" style={{ background: `${color}33`, color: color }}>
          <Icon size={16} />
        </div>
        <div className="font-medium text-sm text-zinc-100 flex-1 truncate">{title}</div>
        <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">{type}</div>
      </div>

      {children && <div className="p-3 text-sm text-zinc-300">{children}</div>}

      {hasOutput && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-5 h-5 border-2 border-zinc-800 hover:scale-125 transition-transform cursor-crosshair"
          style={{ background: color }}
        />
      )}
    </div>
    </>
  );
};
