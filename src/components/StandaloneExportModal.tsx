import React, { useState } from 'react';
import { X, Download, Copy, Check, FileCode2, Shield } from 'lucide-react';
import { generateStandaloneHtml } from '../services/standaloneHtmlGenerator';

interface StandaloneExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StandaloneExportModal: React.FC<StandaloneExportModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const standaloneHtml = generateStandaloneHtml();

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(standaloneHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cy002-shadow-ai-guard-prototype.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-3xl max-h-[85vh] flex flex-col bg-[#FAF7F2] border border-[#DDD5C9] rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#F5F1EB] border-b border-[#E5DFD5] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] text-[#166534]">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#2D2A26]">
                Export Standalone Single-File Prototype
              </h3>
              <p className="text-xs text-[#78716C]">
                HTML + CSS + Vanilla JavaScript &bull; 100% self-contained &bull; Works offline
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#78716C] hover:text-[#2D2A26] hover:bg-[#EAE2D5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          <div className="bg-white border border-[#E5DFD5] rounded-xl p-4 flex items-start gap-3 shadow-xs">
            <Shield className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
            <div className="text-xs text-[#57534E] space-y-1">
              <p className="font-bold text-[#2D2A26]">Pure Single-File HTML Prototype</p>
              <p className="leading-relaxed">
                This generated file contains the complete split-screen prototype: Component 1 (Event Interceptor), Component 2 (Inline Regex Scrubber with Mask &amp; Allow), and Component 3 (Centralized SOC Security Feed) in the same clear, light beige style. You can open it in any web browser without running a server or installing npm packages.
              </p>
            </div>
          </div>

          {/* Code preview snippet */}
          <div>
            <div className="flex items-center justify-between text-xs text-[#78716C] mb-1.5">
              <span>Source Preview (File size: ~{Math.round(standaloneHtml.length / 1024)} KB)</span>
              <span>Single File &bull; No Dependencies</span>
            </div>
            <pre className="bg-white p-3.5 rounded-xl border border-[#E5DFD5] text-[11px] text-[#44403C] max-h-52 overflow-y-auto font-mono leading-relaxed select-all">
              {standaloneHtml.slice(0, 1800)}
              {'\n... [Full code included in download / copy] ...'}
            </pre>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-5 py-3.5 bg-[#F5F1EB] border-t border-[#E5DFD5] flex items-center justify-between">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F9F7F3] text-[#2D2A26] text-xs font-semibold border border-[#DDD5C9] transition-colors shadow-2xs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#15803D]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Full HTML'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-[#78716C] hover:text-[#2D2A26] text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#2D2A26] hover:bg-[#1C1A18] text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#F5F1EB]" />
              <span>Download .html File</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
