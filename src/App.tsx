import React, { useState } from 'react';
import { Sidebar } from './components/canvas/Sidebar';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { SettingsPanel } from './components/forms/SettingsPanel';
import { SandboxModal } from './components/ui/SandboxModal';
import { Play, Download, Upload } from 'lucide-react';
import { useWorkflowStore } from './store/useWorkflowStore';

function App() {
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore();

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ nodes, edges }, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "hr_workflow.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (event.target.files && event.target.files[0]) {
      fileReader.readAsText(event.target.files[0], "UTF-8");
      fileReader.onload = e => {
        if (e.target?.result) {
          try {
            const data = JSON.parse(e.target.result as string);
            if (data.nodes && data.edges) {
              setNodes(data.nodes);
              setEdges(data.edges);
            }
          } catch (err) {
            alert("Invalid JSON file");
          }
        }
      };
    }
  };

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Top Navbar */}
      <header className="h-14 glass-panel border-b border-zinc-800 flex items-center justify-between px-6 z-20 relative">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center font-bold shadow-lg shadow-blue-500/20">
            TR
          </div>
          <h1 className="font-semibold text-lg tracking-tight">HR Workflow Designer</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 mr-4 border-r border-zinc-800 pr-4">
             <label className="cursor-pointer text-zinc-400 hover:text-zinc-200 transition-colors p-2 rounded-lg hover:bg-zinc-800 flex items-center gap-2 text-sm">
                <Upload size={16} />
                <span>Import</span>
                <input type="file" accept=".json" className="hidden" onChange={handleImport} />
             </label>
             <button onClick={handleExport} className="text-zinc-400 hover:text-zinc-200 transition-colors p-2 rounded-lg hover:bg-zinc-800 flex items-center gap-2 text-sm">
                <Download size={16} />
                <span>Export</span>
             </button>
          </div>
          <button 
            onClick={() => setIsSandboxOpen(true)}
            className="flex items-center gap-2 bg-white text-black hover:bg-zinc-200 px-4 py-1.5 rounded-full font-medium text-sm transition-colors"
          >
            <Play size={16} />
            Simulate Workflow
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden relative">
        <Sidebar />
        <WorkflowCanvas />
        <SettingsPanel />
      </main>

      <SandboxModal isOpen={isSandboxOpen} onClose={() => setIsSandboxOpen(false)} />
    </div>
  );
}

export default App;
