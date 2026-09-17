import React from 'react';
import { ShieldCheck, User, Search, EyeOff, Send, ArrowRight } from 'lucide-react';

interface HowItWorksGuideProps {
  onClose: () => void;
}

export const HowItWorksGuide: React.FC<HowItWorksGuideProps> = ({ onClose }) => {
  return (
    <div className="bg-[#F2ECE1] border-b border-[#E0D8CB] p-4 text-xs text-[#44403C] animate-in slide-in-from-top-2 duration-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-[#292524] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#15803D]" />
              How the CY002 Shadow AI Guard Protects Your Data
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#E5DCCF] text-[#57534E]">
              Simple Explanation
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#78716C] hover:text-[#1C1917] font-medium"
          >
            Dismiss &times;
          </button>
        </div>

        <p className="text-[#57534E] mb-3 leading-relaxed text-xs">
          When employees use third-party AI tools (like ChatGPT or Claude) for work, they often accidentally paste sensitive credentials, customer records, or financial information. The <strong>CY002 Guard</strong> operates directly on their computer to ensure sensitive secrets never reach the AI vendor's servers.
        </p>

        {/* 4 Steps in Light Beige Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {/* Step 1 */}
          <div className="bg-white p-3 rounded-lg border border-[#E2DAD0] shadow-xs">
            <div className="flex items-center gap-1.5 font-bold text-[#1C1917] mb-1">
              <span className="w-5 h-5 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px]">1</span>
              <span>Employee In Chrome</span>
            </div>
            <p className="text-[11px] text-[#78716C] leading-snug">
              Employee works on internal company web (Nexus) and opens an AI side panel on the side of the browser.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-3 rounded-lg border border-[#E2DAD0] shadow-xs">
            <div className="flex items-center gap-1.5 font-bold text-[#1C1917] mb-1">
              <span className="w-5 h-5 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px]">2</span>
              <span>Local Interceptor Catches It</span>
            </div>
            <p className="text-[11px] text-[#78716C] leading-snug">
              Before the text is rendered or sent out, an event hook pauses the message in browser memory.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-3 rounded-lg border border-[#E2DAD0] shadow-xs">
            <div className="flex items-center gap-1.5 font-bold text-[#1C1917] mb-1">
              <span className="w-5 h-5 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px]">3</span>
              <span>Mask &amp; Allow Policy</span>
            </div>
            <p className="text-[11px] text-[#78716C] leading-snug">
              Sensitive items (API keys, cards, emails) are replaced with safe tags like <code className="bg-[#FEE2E2] text-[#991B1B] px-1 rounded">[REDACTED_API_KEY]</code>.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-white p-3 rounded-lg border border-[#E2DAD0] shadow-xs">
            <div className="flex items-center gap-1.5 font-bold text-[#1C1917] mb-1">
              <span className="w-5 h-5 rounded-full bg-[#F5F1EB] text-[#78716C] flex items-center justify-center text-[10px]">4</span>
              <span>AI Answers &amp; SOC Logs</span>
            </div>
            <p className="text-[11px] text-[#78716C] leading-snug">
              The AI only receives sanitized text, while the Security Console logs an alert in ~2 milliseconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
