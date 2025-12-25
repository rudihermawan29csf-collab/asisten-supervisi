import React from 'react';
import { Download, Copy, Check } from 'lucide-react';

interface DocumentPreviewProps {
  content: string;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ content }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    // Create a temporary element to copy HTML properly
    const el = document.createElement('div');
    el.innerHTML = content;
    document.body.appendChild(el);
    
    // Select the content
    const range = document.createRange();
    range.selectNode(el);
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
    
    // Copy
    document.execCommand('copy');
    
    // Cleanup
    document.body.removeChild(el);
    window.getSelection()?.removeAllRanges();

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const preHtml = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Export HTML to Word Document with JavaScript</title></head><body>";
    const postHtml = "</body></html>";
    const html = preHtml + content + postHtml;

    const blob = new Blob(['\ufeff', html], {
        type: 'application/msword'
    });
    
    // Create download link element
    const downloadLink = document.createElement("a");
    const url = URL.createObjectURL(blob);
    const filename = `Dokumen_Supervisi.doc`;
    
    downloadLink.href = url;
    downloadLink.download = filename;
    
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  if (!content) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
        <h3 className="font-semibold text-slate-700">Pratinjau Dokumen</h3>
        <div className="flex gap-2">
           <button 
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Disalin' : 'Salin'}
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Download Word
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-8 bg-white">
        <div 
          className="document-content prose prose-slate max-w-none prose-headings:font-bold prose-p:text-justify prose-table:border-collapse prose-th:border prose-th:border-slate-300 prose-td:border prose-td:border-slate-300 prose-th:p-2 prose-td:p-2"
          dangerouslySetInnerHTML={{ __html: content }} 
        />
      </div>
    </div>
  );
};