import React, { useEffect, useState } from 'react';
import { useWorkflowStore } from '../../store/useWorkflowStore';
import { WorkflowNodeData, MockAction } from '../../types/workflow';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';
import { Select } from '../ui/Select';
import { fetchAutomations } from '../../api/mockApi';
import { X } from 'lucide-react';

export const SettingsPanel: React.FC = () => {
  const { nodes, selectedNodeId, updateNodeData, setSelectedNodeId } = useWorkflowStore();
  const [automations, setAutomations] = useState<MockAction[]>([]);

  useEffect(() => {
    fetchAutomations().then(setAutomations);
  }, []);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <aside className="w-80 glass-panel border-l border-zinc-800 p-6 flex flex-col items-center justify-center text-center z-10 relative">
        <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mb-4 border border-zinc-800">
           <span className="text-zinc-500 text-2xl">+</span>
        </div>
        <p className="text-zinc-400 text-sm">Select a node on the canvas to configure its properties.</p>
      </aside>
    );
  }

  const data = selectedNode.data;

  const handleChange = (field: string, value: any) => {
    updateNodeData(selectedNode.id, { [field]: value });
  };

  return (
    <aside className="w-80 glass-panel border-l border-zinc-800 flex flex-col h-full shrink-0 z-10 relative">
      <div className="p-4 border-b border-zinc-800/50 flex justify-between items-center bg-zinc-900/30">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Configuration</h2>
          <p className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-semibold">{data.type}</p>
        </div>
        <button 
          onClick={() => setSelectedNodeId(null)}
          className="p-1.5 hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-5 flex flex-col gap-5 overflow-y-auto">
        <div className="space-y-1.5">
          <Label htmlFor="title">Node Title</Label>
          <Input
            id="title"
            value={data.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Enter title..."
          />
        </div>

        {data.type === 'startNode' && (
          <div className="space-y-1.5">
            <Label>Metadata JSON (Optional)</Label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-zinc-700 bg-zinc-900/50 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              placeholder='{"key": "value"}'
              value={data.metadata ? JSON.stringify(data.metadata) : ''}
              onChange={(e) => {
                try {
                  const val = e.target.value ? JSON.parse(e.target.value) : undefined;
                  handleChange('metadata', val);
                } catch (err) {
                  // Ignore parse errors while typing
                }
              }}
            />
          </div>
        )}

        {data.type === 'taskNode' && (
          <>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-zinc-700 bg-zinc-900/50 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={data.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Assignee</Label>
              <Input
                value={data.assignee || ''}
                onChange={(e) => handleChange('assignee', e.target.value)}
                placeholder="e.g. hr@company.com"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Due Date</Label>
              <Input
                type="date"
                value={data.dueDate || ''}
                onChange={(e) => handleChange('dueDate', e.target.value)}
              />
            </div>
          </>
        )}

        {data.type === 'approvalNode' && (
          <>
            <div className="space-y-1.5">
              <Label>Approver Role</Label>
              <Select
                value={data.approverRole || ''}
                onChange={(e) => handleChange('approverRole', e.target.value)}
                options={[
                  { value: 'Manager', label: 'Manager' },
                  { value: 'HRBP', label: 'HR Business Partner' },
                  { value: 'Director', label: 'Director' },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Auto-approve Threshold (Days)</Label>
              <Input
                type="number"
                min="0"
                value={data.autoApproveThreshold || 0}
                onChange={(e) => handleChange('autoApproveThreshold', parseInt(e.target.value))}
              />
            </div>
          </>
        )}

        {data.type === 'automatedNode' && (
          <>
            <div className="space-y-1.5">
              <Label>Action Type</Label>
              <Select
                value={data.actionId || ''}
                onChange={(e) => {
                  handleChange('actionId', e.target.value);
                  handleChange('actionParams', {}); // Reset params on change
                }}
                options={automations.map(a => ({ value: a.id, label: a.label }))}
              />
            </div>
            
            {data.actionId && (
              <div className="mt-4 p-4 border border-zinc-800 rounded-lg bg-zinc-900/30 space-y-3">
                <Label className="text-violet-400">Action Parameters</Label>
                {automations.find(a => a.id === data.actionId)?.params.map((param) => (
                  <div key={param} className="space-y-1">
                    <Label className="text-[10px] uppercase text-zinc-500">{param}</Label>
                    <Input
                      className="h-8 text-xs bg-zinc-950"
                      value={(data.actionParams as any)?.[param] || ''}
                      onChange={(e) => {
                        const currentParams = (data.actionParams as any) || {};
                        handleChange('actionParams', { ...currentParams, [param]: e.target.value });
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {data.type === 'endNode' && (
          <>
            <div className="space-y-1.5">
              <Label>End Message</Label>
              <textarea
                className="flex min-h-[60px] w-full rounded-md border border-zinc-700 bg-zinc-900/50 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-red-500"
                value={data.endMessage || ''}
                onChange={(e) => handleChange('endMessage', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <input
                type="checkbox"
                id="isSummary"
                checked={data.isSummary || false}
                onChange={(e) => handleChange('isSummary', e.target.checked)}
                className="rounded border-zinc-700 bg-zinc-900 text-blue-500 focus:ring-blue-500"
              />
              <Label htmlFor="isSummary">Generate Summary Report</Label>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
