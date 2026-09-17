import React, { useState } from 'react';
import {
  Shield,
  ShieldAlert,
  Volume2,
  VolumeX,
  Download,
  HelpCircle,
  CheckCircle,
  Laptop,
  Columns,
} from 'lucide-react';
import { soundFX } from '../services/soundFx';

interface HeaderProps {
  onOpenExportModal: () => void;
  activeAlertCount: number;
  onToggleGuide: () => void;
  showGuide: boolean;
  activeView: 'employee' | 'soc' | 'split';
  onChangeView: (view: 'employee' | 'soc' | 'split') => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenExportModal,
  activeAlertCount,
  onToggleGuide,
  showGuide,
  activeView,
  onChangeView,
}) => {
  const [audioEnabled, setAudioEnabled] = useState(false);

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    soundFX.enabled = next;
    if (next) {
      soundFX.playCleanPing();
    }
  };

  return (
    <header className="h-16 bg-[#F5F1EB] border-b border-[#E5DFD5] px-3 sm:px-6 flex items-center justify-between z-20 select-none shrink-0">
      {/* Brand & Main Title */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#EAE2D5] border border-[#DDD3C4] text-[#1E5D38] shadow-2xs">
          <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-[#15803D]" />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-sm sm:text-base text-[#2D2A26] tracking-tight">
              CY002 Exfiltration Guard
            </h1>
            <span className="hidden md:inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#DCFCE7] border border-[#86EFAC] text-[#166534]">
              Active
            </span>
          </div>
          <p className="text-[11px] text-[#78716C] hidden xl:block">
            Client-Side Interceptor &bull; Mask &amp; Allow Policy
          </p>
        </div>
      </div>

      {/* Center: Prominent View Mode Switcher (Employee vs SOC vs Split) */}
      <div className="flex items-center gap-1 bg-[#E8E0D2] p-1 rounded-xl border border-[#D5CBBF] shadow-inner">
        {/* Button 1: Employee Workstation (Full Focus) */}
        <button
          id="view-mode-employee-btn"
          onClick={() => onChangeView('employee')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            activeView === 'employee'
              ? 'bg-[#2D2A26] text-white shadow-xs'
              : 'text-[#57534E] hover:text-[#2D2A26] hover:bg-[#FAF7F2]'
          }`}
          title="Open Employee Chrome Browser & AI Assistant in full screen"
        >
          <Laptop className="w-3.5 h-3.5 text-[#86EFAC]" />
          <span>Employee Browser</span>
        </button>

        {/* Button 2: SOC Security Console (Full Focus) */}
        <button
          id="view-mode-soc-btn"
          onClick={() => onChangeView('soc')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative ${
            activeView === 'soc'
              ? 'bg-[#2D2A26] text-white shadow-xs'
              : 'text-[#57534E] hover:text-[#2D2A26] hover:bg-[#FAF7F2]'
          }`}
          title="Open Centralized SOC Console to monitor live security telemetry"
        >
          <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
          <span>SOC Monitor</span>
          {activeAlertCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-[#DC2626] text-white text-[10px] font-bold">
              {activeAlertCount}
            </span>
          )}
        </button>

        {/* Button 3: Split View */}
        <button
          id="view-mode-split-btn"
          onClick={() => onChangeView('split')}
          className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
            activeView === 'split'
              ? 'bg-[#2D2A26] text-white shadow-xs'
              : 'text-[#57534E] hover:text-[#2D2A26] hover:bg-[#FAF7F2]'
          }`}
          title="View both Employee Browser and SOC Monitor side-by-side"
        >
          <Columns className="w-3.5 h-3.5" />
          <span>Split</span>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Threat Counter Badge */}
        {activeAlertCount > 0 ? (
          <div
            onClick={() => onChangeView('soc')}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-xs font-semibold cursor-pointer hover:bg-[#FECACA] transition-colors"
            title="Click to switch to SOC Monitor"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>{activeAlertCount} Caught</span>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] text-[#166534] text-xs font-semibold">
            <CheckCircle className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>Zero Leaks</span>
          </div>
        )}

        {/* How It Works Explainer Toggle */}
        <button
          onClick={onToggleGuide}
          className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
            showGuide
              ? 'bg-[#EAE2D5] border-[#D1C5B2] text-[#2D2A26]'
              : 'bg-white border-[#E5DFD5] text-[#57534E] hover:bg-[#F9F7F3] hover:text-[#2D2A26]'
          }`}
          title="Explain how this security prototype works"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#15803D]" />
          <span>{showGuide ? 'Hide Guide' : 'Guide'}</span>
        </button>

        {/* Audio FX Toggle */}
        <button
          id="audio-fx-toggle-btn"
          onClick={toggleAudio}
          className={`flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
            audioEnabled
              ? 'bg-[#E0F2FE] border-[#BAE6FD] text-[#0369A1]'
              : 'bg-white border-[#E5DFD5] text-[#78716C] hover:bg-[#F9F7F3] hover:text-[#2D2A26]'
          }`}
          title={audioEnabled ? 'Sound alerts enabled' : 'Sound alerts muted'}
        >
          {audioEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#0284C7]" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>

        {/* Standalone HTML Export */}
        <button
          id="export-standalone-btn"
          onClick={onOpenExportModal}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#2D2A26] text-white hover:bg-[#1C1A18] transition-colors shadow-2xs"
          title="Download single-file standalone HTML prototype"
        >
          <Download className="w-3.5 h-3.5 text-[#F5F1EB]" />
          <span className="hidden lg:inline">Export HTML</span>
        </button>
      </div>
    </header>
  );
};
