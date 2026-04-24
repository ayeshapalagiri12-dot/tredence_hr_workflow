import React, { useState } from 'react';
import { Play, X, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { useWorkflowStore } from '../../store/useWorkflowStore';
import { simulateWorkflow, SimulationResult } from '../../api/mockApi';

interface SandboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SandboxModal: React.FC<SandboxModalProps> = ({ isOpen, onClose }) => {
  const { nodes, edges } = useWorkflowStore();
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  if (!isOpen) return null;

  const handleSimulate = async () => {
    setIsRunning(true);
    setResult(null);
    
    // Serialize graph
    const workflowDef = { nodes, edges };
    
    try {
      const simResult = await simulateWorkflow(workflowDef);
      setResult(simResult);
    } catch (error) {
      setResult({
        success: false,
        logs: [],
        errors: ['Simulation failed due to an unexpected error.'],
      });
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
          <div className="flex items-center gap-2 text-zinc-100">
            <Play size={18} className="text-blue-500" />
            <h2 className="font-semibold text-lg">Workflow Sandbox</h2>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {!result && !isRunning && (
            <div className="text-center py-12">
              <p className="text-zinc-400 mb-6">
                Ready to simulate your workflow. This will validate the structure and run a mock execution path.
              </p>
              <button
                onClick={handleSimulate}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-blue-900/20"
              >
                Start Simulation
              </button>
            </div>
          )}

          {isRunning && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
              <p className="text-zinc-400">Executing workflow...</p>
            </div>
          )}

          {result && !isRunning && (
            <div className="space-y-6">
              <div className={`p-4 rounded-lg border ${result.success ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-400' : 'bg-red-950/30 border-red-900/50 text-red-400'} flex items-start gap-3`}>
                {result.success ? <CheckCircle2 className="mt-0.5" /> : <AlertCircle className="mt-0.5" />}
                <div>
                  <h3 className="font-semibold">{result.success ? 'Simulation Successful' : 'Simulation Failed'}</h3>
                  {!result.success && result.errors.length > 0 && (
                    <ul className="mt-2 text-sm space-y-1 list-disc list-inside">
                      {result.errors.map((err, i) => <li key={i}>{err}</li>)}
                    </ul>
                  )}
                </div>
              </div>

              {result.logs.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-zinc-300 font-medium text-sm uppercase tracking-wide">Execution Trace</h4>
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4 space-y-3 font-mono text-xs">
                    {result.logs.map((log, i) => (
                      <div key={i} className="flex items-start gap-2 text-zinc-400">
                        <ChevronRight size={14} className="mt-0.5 text-zinc-600 shrink-0" />
                        <span className={log.includes('Completed') || log.includes('Started') ? 'text-blue-400' : ''}>{log}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-4 border-t border-zinc-800">
                <button
                  onClick={handleSimulate}
                  className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Run Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
