import React, { useState, useRef, useEffect, useMemo } from 'react';
import { SchoolConfig, DocType, SupervisionType, UploadedFile } from '../types';
import { generateDocument } from '../services/geminiService';
import { DocumentPreview } from './DocumentPreview';
import { Upload, FileText, Loader2, Sparkles, X, Trash2 } from 'lucide-react';

interface WorkspaceProps {
  config: SchoolConfig;
  selectedDoc: DocType;
  selectedSupervision: SupervisionType;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  config,
  selectedDoc,
  selectedSupervision
}) => {
  const [contextText, setContextText] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Store files by field ID
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, UploadedFile>>({});
  
  // Track which field is currently being uploaded
  const activeUploadId = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clear files when supervision type changes to avoid confusion
  useEffect(() => {
    setUploadedFiles({});
    setError(null);
  }, [selectedSupervision]);

  // Configuration for upload fields based on supervision type
  const uploadFields = useMemo(() => {
    switch (selectedSupervision) {
      case SupervisionType.AKADEMIK:
        return [
          { id: 'jadwal_admin_ganjil', label: 'Jadwal Supervisi Administrasi Guru (Ganjil)' },
          { id: 'jadwal_admin_genap', label: 'Jadwal Supervisi Administrasi Guru (Genap)' },
          { id: 'jadwal_ajar_ganjil', label: 'Jadwal Supervisi Pembelajaran (Ganjil)' },
          { id: 'jadwal_ajar_genap', label: 'Jadwal Supervisi Pembelajaran (Genap)' },
          { id: 'lain', label: 'Lain-lain' }
        ];
      case SupervisionType.TENDIK:
        return [
          { id: 'jadwal_tendik_ganjil', label: 'Jadwal Supervisi Tendik (Ganjil)' },
          { id: 'jadwal_tendik_genap', label: 'Jadwal Supervisi Tendik (Genap)' },
          { id: 'nama_tendik', label: 'Daftar Nama Tendik' },
          { id: 'lain', label: 'Lain-lain' }
        ];
      case SupervisionType.EKSTRAKURIKULER:
        return [
          { id: 'jadwal_ekskul_ganjil', label: 'Jadwal Ekstrakurikuler (Ganjil)' },
          { id: 'jadwal_ekskul_genap', label: 'Jadwal Ekstrakurikuler (Genap)' },
          { id: 'nama_pembina', label: 'Nama Pembina Ekstrakurikuler' },
          { id: 'lain', label: 'Lain-lain' }
        ];
      default:
        return [
          { id: 'general', label: 'Dokumen Pendukung' }
        ];
    }
  }, [selectedSupervision]);

  const triggerUpload = (id: string) => {
    activeUploadId.current = id;
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const id = activeUploadId.current;
    
    if (!file || !id) return;

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Ukuran file maksimal 5MB");
      return;
    }

    // Validate MIME type
    const supportedMimeTypes = [
      'application/pdf',
      'text/plain',
      'text/csv',
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/heic',
      'image/heif'
    ];

    if (!supportedMimeTypes.includes(file.type)) {
      setError(`Format file ${file.type} tidak didukung. Harap gunakan PDF, Gambar, atau Text.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      const base64 = result.split(',')[1];
      
      const fieldConfig = uploadFields.find(f => f.id === id);
      
      setUploadedFiles(prev => ({
        ...prev,
        [id]: {
          id: id,
          label: fieldConfig ? fieldConfig.label : 'File',
          name: file.name,
          base64: base64,
          mimeType: file.type
        }
      }));
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (id: string) => {
    setUploadedFiles(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleGenerate = async () => {
    if (!process.env.API_KEY) {
      setError("API KEY tidak ditemukan. Pastikan environment variable diset.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const filesArray = Object.values(uploadedFiles) as UploadedFile[];
      
      const html = await generateDocument({
        config,
        docType: selectedDoc,
        supervisionType: selectedSupervision,
        contextText,
        files: filesArray
      });
      setGeneratedContent(html);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 h-full overflow-hidden bg-slate-50 flex flex-col relative">
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Input Area */}
        <div className={`flex flex-col border-r border-slate-200 bg-white transition-all duration-300 ${generatedContent ? 'w-1/3' : 'w-full max-w-3xl mx-auto border-x'}`}>
          <div className="p-6 border-b border-slate-100">
             <h2 className="text-xl font-bold text-slate-800">
                Buat {selectedDoc.replace('_', ' ')}
             </h2>
             <p className="text-slate-500 text-sm mt-1">
                Supervisi {selectedSupervision}
             </p>
          </div>
          
          <div className="p-6 flex-1 overflow-y-auto space-y-6">
            
            {/* Dynamic Upload Section */}
            <div className="space-y-4">
              <label className="text-sm font-semibold text-slate-700 block">
                1. Upload Dokumen Pendukung
              </label>
              <p className="text-xs text-slate-500 mb-2">
                Format didukung: PDF, Gambar, Text, CSV (Max 5MB). File Word (.doc/.docx) TIDAK didukung.
              </p>
              
              <div className="grid gap-3">
                {uploadFields.map((field) => {
                  const file = uploadedFiles[field.id];
                  return (
                    <div key={field.id} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-slate-600 uppercase tracking-wide">
                          {field.label}
                        </span>
                        {!file && (
                           <span className="text-[10px] text-slate-400 bg-white px-2 py-0.5 rounded border">Opsional</span>
                        )}
                      </div>
                      
                      {!file ? (
                        <button 
                          onClick={() => triggerUpload(field.id)}
                          className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 rounded-md hover:border-blue-400 hover:bg-white transition-all text-xs text-slate-500 hover:text-blue-500 group"
                        >
                          <Upload className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                          Klik untuk upload
                        </button>
                      ) : (
                        <div className="flex items-center justify-between bg-white border border-blue-100 p-2 rounded shadow-sm">
                           <div className="flex items-center gap-2 overflow-hidden">
                              <div className="bg-blue-100 p-1.5 rounded text-blue-600 flex-shrink-0">
                                <FileText className="w-4 h-4" />
                              </div>
                              <span className="text-sm text-slate-700 truncate">{file.name}</span>
                           </div>
                           <button 
                            onClick={() => removeFile(field.id)}
                            className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded transition-colors"
                           >
                              <Trash2 className="w-4 h-4" />
                           </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Hidden Input for handling file selection */}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".pdf,.txt,.csv,.jpg,.jpeg,.png,.webp,.heic,.heif"
                onChange={handleFileChange}
              />
            </div>

            {/* Context Text Area */}
            <div className="space-y-2">
               <label className="text-sm font-semibold text-slate-700 block">
                2. Catatan Tambahan (Opsional)
              </label>
              <textarea
                value={contextText}
                onChange={(e) => setContextText(e.target.value)}
                placeholder="Tuliskan poin-poin penting, daftar nama guru, atau temuan khusus yang ingin dimasukkan..."
                className="w-full h-32 p-4 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              ></textarea>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md border border-red-100 flex items-start gap-2">
                <X className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {error}
              </div>
            )}
          </div>

          <div className="p-6 border-t border-slate-100 bg-slate-50">
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-lg font-medium transition-all shadow-lg shadow-slate-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sedang Menyusun Dokumen...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  Generate Dokumen
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Preview Area */}
        {generatedContent && (
          <div className="flex-1 bg-slate-100 p-6 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
             <DocumentPreview content={generatedContent} />
          </div>
        )}
      </div>
    </div>
  );
};