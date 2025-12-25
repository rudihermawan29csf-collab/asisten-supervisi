import React from 'react';
import { SchoolConfig, DocType, SupervisionType } from '../types';
import { Settings, FileText, User, Users, Calendar, Award } from 'lucide-react';

interface SidebarProps {
  config: SchoolConfig;
  setConfig: React.Dispatch<React.SetStateAction<SchoolConfig>>;
  selectedDoc: DocType;
  setSelectedDoc: (t: DocType) => void;
  selectedSupervision: SupervisionType;
  setSelectedSupervision: (t: SupervisionType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  config,
  setConfig,
  selectedDoc,
  setSelectedDoc,
  selectedSupervision,
  setSelectedSupervision
}) => {

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-80 bg-white border-r border-slate-200 h-full flex flex-col shadow-sm overflow-y-auto z-10">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-1">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-bold text-lg text-slate-800 tracking-tight">E-Supervisi</h1>
        </div>
        <p className="text-xs text-slate-500 pl-11">Asisten Digital SMPN 3 Pacet</p>
      </div>

      <div className="p-6 space-y-8 flex-1">
        
        {/* Section 1: Profil Sekolah */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <User className="w-3 h-3" /> Profil Sekolah
          </h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Nama Sekolah</label>
              <input
                type="text"
                name="schoolName"
                value={config.schoolName}
                onChange={handleChange}
                className="w-full text-sm border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Nama Kepala Sekolah</label>
              <input
                type="text"
                name="principalName"
                value={config.principalName}
                onChange={handleChange}
                className="w-full text-sm border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">NIP</label>
              <input
                type="text"
                name="nip"
                value={config.nip}
                onChange={handleChange}
                className="w-full text-sm border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                 <label className="block text-xs font-medium text-slate-600 mb-1">Tahun Ajar</label>
                 <input
                  type="text"
                  name="year"
                  value={config.year}
                  onChange={handleChange}
                  className="w-full text-sm border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-all"
                />
              </div>
              <div>
                 <label className="block text-xs font-medium text-slate-600 mb-1">Semester</label>
                 <select
                  name="semester"
                  value={config.semester}
                  onChange={handleChange}
                  className="w-full text-sm border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-all"
                >
                  <option value="Ganjil">Ganjil</option>
                  <option value="Genap">Genap</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Jenis Dokumen */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-3 h-3" /> Jenis Dokumen
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {Object.values(DocType).map((doc) => (
              <button
                key={doc}
                onClick={() => setSelectedDoc(doc)}
                className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-between group ${
                  selectedDoc === doc
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50'
                }`}
              >
                {doc.replace('_', ' ')}
                {selectedDoc === doc && <div className="w-2 h-2 rounded-full bg-white"></div>}
              </button>
            ))}
          </div>
        </div>

        {/* Section 3: Jenis Supervisi */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Users className="w-3 h-3" /> Sasaran Supervisi
          </h3>
          <div className="grid grid-cols-1 gap-2">
             <button
                onClick={() => setSelectedSupervision(SupervisionType.AKADEMIK)}
                className={`text-left px-4 py-2.5 rounded-md text-sm transition-colors flex items-center gap-3 ${
                  selectedSupervision === SupervisionType.AKADEMIK
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className={`p-1.5 rounded ${selectedSupervision === SupervisionType.AKADEMIK ? 'bg-blue-200' : 'bg-slate-100'}`}>
                   <User className="w-4 h-4" />
                </div>
                Akademik Guru
              </button>
               <button
                onClick={() => setSelectedSupervision(SupervisionType.TENDIK)}
                className={`text-left px-4 py-2.5 rounded-md text-sm transition-colors flex items-center gap-3 ${
                  selectedSupervision === SupervisionType.TENDIK
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                 <div className={`p-1.5 rounded ${selectedSupervision === SupervisionType.TENDIK ? 'bg-blue-200' : 'bg-slate-100'}`}>
                   <Calendar className="w-4 h-4" />
                </div>
                Tenaga Kependidikan
              </button>
               <button
                onClick={() => setSelectedSupervision(SupervisionType.EKSTRAKURIKULER)}
                className={`text-left px-4 py-2.5 rounded-md text-sm transition-colors flex items-center gap-3 ${
                  selectedSupervision === SupervisionType.EKSTRAKURIKULER
                     ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                 <div className={`p-1.5 rounded ${selectedSupervision === SupervisionType.EKSTRAKURIKULER ? 'bg-blue-200' : 'bg-slate-100'}`}>
                   <Award className="w-4 h-4" />
                </div>
                Ekstrakurikuler
              </button>
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-100 text-center">
        <p className="text-[10px] text-slate-400">Versi 1.0.0 &copy; 2025</p>
      </div>
    </div>
  );
};