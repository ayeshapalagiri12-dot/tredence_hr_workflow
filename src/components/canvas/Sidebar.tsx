import React from 'react';
import { Play, CheckSquare, ShieldCheck, Bot, Flag } from 'lucide-react';

const nodeTemplates = [
  { type: 'startNode', label: 'Start', icon: Play, color: '#10b981' },
  { type: 'taskNode', label: 'Human Task', icon: CheckSquare, color: '#3b82f6' },
  { type: 'approvalNode', label: 'Approval Step', icon: ShieldCheck, color: '#f59e0b' },
  { type: 'automatedNode', label: 'System Action', icon: Bot, color: '#8b5cf6' },
  { type: 'endNode', label: 'End', icon: Flag, color: '#ef4444' },
];

export const Sidebar: React.FC = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 glass-panel border-r border-zinc-800 flex flex-col h-full shrink-0 z-10 relative">
      <div className="p-4 border-b border-zinc-800/50">
        <h2 className="text-lg font-semibold text-zinc-100">Workflow Nodes</h2>
        <p className="text-xs text-zinc-500 mt-1">Drag nodes to the canvas to build your process.</p>
      </div>
      <div className="p-4 flex flex-col gap-3 overflow-y-auto">
        {nodeTemplates.map((template) => {
          const Icon = template.icon;
          return (
            <div
              key={template.type}
              className="flex items-center p-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 cursor-grab transition-all active:cursor-grabbing"
              onDragStart={(event) => onDragStart(event, template.type)}
              draggable
            >
              <div className="p-1.5 rounded bg-zinc-800 mr-3" style={{ color: template.color }}>
                <Icon size={18} />
              </div>
              <span className="text-sm font-medium text-zinc-300">{template.label}</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
