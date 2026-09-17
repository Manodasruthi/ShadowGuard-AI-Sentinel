import React, { useState } from 'react';
import { X, ShieldAlert, ShieldCheck, ArrowRight, Copy, Check, Info } from 'lucide-react';
import { SocAlertEvent } from '../types';

interface PayloadInspectorModalProps {
  event: SocAlertEvent | null;
  onClose: () => void;
}

export const PayloadInspectorModal: React.FC<PayloadInspectorModalProps> = ({ event, onClose }) => {
  const [copiedRaw, setCopiedRaw] = useState(false);
  const [copiedScrubbed, setCopiedScrubbed] = useState(false);

  if (!event) return null;

  const copyText = (text: string, isRaw: boolean) => {
    navigator.clipboard.writeText(text);
    if (isRaw) {
      setCopiedRaw(true);
      setTimeout(() => setCopiedRaw(false), 2000);
    } else {
      setCopiedScrubbed(true);
      setTimeout(() => setCopiedScrubbed(false), 2000);
    }
  };

  const formatDateTime = (ts: string) => {
    try {
      const d = new Date(ts);
      if (!isNaN(d.getTime())) {
        return d.toLocaleString();
      }
      return ts;
    } catch {
      return ts;
    }
  };

  const isHigh = event.threatLevel === 'HIGH' || event.threatLevel === 'CRITICAL';
  const isMedium = event.threatLevel === 'MEDIUM';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#FAF7F2] border border-[#DDD5C9] rounded-2xl shadow-xl overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-4 bg-[#F5F1EB] border-b border-[#E5DFD5] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-lg ${
                isHigh
                  ? 'bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5]'
                  : isMedium
                  ? 'bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]'
                  : 'bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]'
              }`}
            >
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-[#2D2A26]">Inspection Details &bull; {event.id}</h3>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-bold border ${
                    isHigh
                      ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                      : isMedium
                      ? 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]'
                      : 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                  }`}
                >
                  {event.threatLevel}
                </span>
              </div>
              <p className="text-xs text-[#78716C]">
                {formatDateTime(event.timestamp)} &bull; Intercepted and scanned in {event.inspectionTimeMs}ms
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

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Metadata Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-white p-3 rounded-xl border border-[#E5DFD5]">
              <span className="text-[#78716C] text-[11px] block">Source Endpoint</span>
              <span className="text-[#2D2A26] font-semibold text-xs">{event.sourceEndpoint}</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E5DFD5]">
              <span className="text-[#78716C] text-[11px] block">Destination</span>
              <span className="text-[#2D2A26] font-semibold text-xs">{event.destinationApp}</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E5DFD5]">
              <span className="text-[#78716C] text-[11px] block">Action Applied</span>
              <span className="text-[#15803D] font-semibold text-xs">{event.actionTaken}</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E5DFD5]">
              <span className="text-[#78716C] text-[11px] block">Scan Speed</span>
              <span className="text-[#2D2A26] font-semibold text-xs">{event.inspectionTimeMs} ms</span>
            </div>
          </div>

          {/* Detections Summary */}
          {event.detections.length > 0 && (
            <div className="bg-white rounded-xl border border-[#E5DFD5] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#F5F1EB] border-b border-[#E5DFD5] flex items-center justify-between">
                <span className="font-bold text-[#2D2A26] text-xs">Masked Items ({event.detections.length})</span>
                <span className="text-xs text-[#991B1B] font-medium">Replaced before reaching AI</span>
              </div>
              <div className="divide-y divide-[#F3EFEA]">
                {event.detections.map((det, i) => (
                  <div key={i} className="p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#2D2A26]">{det.ruleName}</span>
                      <span className="text-[#78716C] font-mono text-[11px]">({det.maskedSnippet})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E]" />
                      <code className="px-2 py-0.5 rounded bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] font-mono font-semibold text-xs">
                        {det.replacementTag}
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Side by Side Comparison: Before & After */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Left: Original Payload */}
            <div className="bg-white rounded-xl border border-[#E5DFD5] overflow-hidden flex flex-col">
              <div className="px-3.5 py-2 bg-[#FEE2E2]/50 border-b border-[#FCA5A5]/60 flex items-center justify-between text-xs">
                <span className="font-bold text-[#991B1B]">1. What Employee Typed (Intercepted)</span>
                <button
                  onClick={() => copyText(event.rawPayload, true)}
                  className="flex items-center gap-1 text-[#78716C] hover:text-[#2D2A26]"
                >
                  {copiedRaw ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="text-[11px]">{copiedRaw ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="p-3.5 flex-1 bg-[#FAF7F2] font-mono text-xs text-[#2D2A26] whitespace-pre-wrap leading-relaxed select-text">
                {event.rawPayload}
              </div>
            </div>

            {/* Right: Sanitized Egress Payload */}
            <div className="bg-white rounded-xl border border-[#E5DFD5] overflow-hidden flex flex-col">
              <div className="px-3.5 py-2 bg-[#DCFCE7]/50 border-b border-[#86EFAC]/60 flex items-center justify-between text-xs">
                <span className="font-bold text-[#166534]">2. What AI Actually Received (Sanitized)</span>
                <button
                  onClick={() => copyText(event.scrubbedPayload, false)}
                  className="flex items-center gap-1 text-[#78716C] hover:text-[#2D2A26]"
                >
                  {copiedScrubbed ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="text-[11px]">{copiedScrubbed ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="p-3.5 flex-1 bg-[#FAF7F2] font-mono text-xs text-[#2D2A26] whitespace-pre-wrap leading-relaxed select-text">
                {event.scrubbedPayload}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#F5F1EB] border-t border-[#E5DFD5] flex items-center justify-between">
          <span className="text-xs text-[#78716C]">
            Data safely scrubbed by local browser sandbox &bull; Zero secrets sent externally
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#2D2A26] text-white text-xs font-semibold hover:bg-[#1C1A18] transition-colors shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
