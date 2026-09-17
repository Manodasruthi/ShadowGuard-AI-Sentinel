import React from 'react';
import { ShieldCheck, Database, Send, Cpu, Check } from 'lucide-react';

interface PipelineVisualizerProps {
  isProcessing: boolean;
  lastThreatLevel: string | null;
  lastLatency: number | null;
}

export const PipelineVisualizer: React.FC<PipelineVisualizerProps> = ({
  isProcessing,
  lastThreatLevel,
  lastLatency,
}) => {
  return (
    <div className="bg-[#FAF7F2] border-b border-[#E8E2D8] px-4 sm:px-6 py-2.5 text-xs text-[#57534E] select-none">
      <div className="flex flex-wrap items-center justify-between gap-3 max-w-full">
        {/* Pipeline Title */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#15803D]"></div>
          <span className="font-semibold text-[#292524]">Real-Time Protection Pipeline:</span>
        </div>

        {/* 4 Steps in Light Beige */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] overflow-x-auto py-0.5">
          {/* Step 1 */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#DDD5C9] text-[#44403C] shadow-xs">
            <span className="w-4 h-4 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px] font-bold">1</span>
            <span>Input Hook</span>
          </div>

          <span className="text-[#A8A29E]">&rarr;</span>

          {/* Step 2 */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-all shadow-xs ${
              isProcessing
                ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E] font-medium scale-105'
                : 'bg-white border-[#DDD5C9] text-[#44403C]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px] font-bold">2</span>
            <span>Regex Scanner</span>
          </div>

          <span className="text-[#A8A29E]">&rarr;</span>

          {/* Step 3 */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-all shadow-xs ${
              isProcessing
                ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E] font-medium scale-105'
                : 'bg-white border-[#DDD5C9] text-[#44403C]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px] font-bold">3</span>
            <span>Mask &amp; Allow</span>
          </div>

          <span className="text-[#A8A29E]">&rarr;</span>

          {/* Step 4 */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#DDD5C9] text-[#44403C] shadow-xs">
            <span className="w-4 h-4 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px] font-bold">4</span>
            <span>Safe Egress to AI</span>
          </div>
        </div>

        {/* Live Execution Status */}
        <div className="flex items-center gap-2">
          {isProcessing ? (
            <span className="text-[#D97706] flex items-center gap-1.5 font-medium animate-pulse">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F59E0B]"></span>
              Scanning in browser...
            </span>
          ) : lastThreatLevel ? (
            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                  lastThreatLevel === 'HIGH' || lastThreatLevel === 'CRITICAL'
                    ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                    : lastThreatLevel === 'MEDIUM'
                    ? 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]'
                    : 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                }`}
              >
                Status: {lastThreatLevel}
              </span>
              {lastLatency !== null && (
                <span className="text-[#78716C] text-[11px] hidden sm:inline">
                  Latency: <strong>{lastLatency}ms</strong>
                </span>
              )}
            </div>
          ) : (
            <span className="text-[#78716C] text-[11px] flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-[#16A34A]" />
              Ready &bull; Type a message below
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
