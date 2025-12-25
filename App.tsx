import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Workspace } from './components/Workspace';
import { SchoolConfig, DocType, SupervisionType } from './types';

const App: React.FC = () => {
  // Initial Config State
  const [config, setConfig] = useState<SchoolConfig>({
    schoolName: 'SMPN 3 Pacet',
    principalName: 'Didik Sulistyo, M.M.Pd.',
    nip: '196605181989011002',
    year: '2025/2026',
    semester: 'Ganjil'
  });

  const [selectedDoc, setSelectedDoc] = useState<DocType>(DocType.PROGRAM);
  const [selectedSupervision, setSelectedSupervision] = useState<SupervisionType>(SupervisionType.AKADEMIK);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <Sidebar 
        config={config} 
        setConfig={setConfig} 
        selectedDoc={selectedDoc}
        setSelectedDoc={setSelectedDoc}
        selectedSupervision={selectedSupervision}
        setSelectedSupervision={setSelectedSupervision}
      />
      
      <main className="flex-1 relative z-0">
        <Workspace 
          config={config}
          selectedDoc={selectedDoc}
          selectedSupervision={selectedSupervision}
        />
      </main>
    </div>
  );
};

export default App;