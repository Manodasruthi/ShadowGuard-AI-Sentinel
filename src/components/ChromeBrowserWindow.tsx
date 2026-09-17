import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Home,
  Lock,
  Star,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  PanelRight,
  MoreVertical,
  Plus,
  X,
  Globe,
  Layers,
  Maximize2,
} from 'lucide-react';
import { CompanyWebPortal } from './CompanyWebPortal';
import { EmployeeAiSidePanel } from './EmployeeAiSidePanel';
import { ChatMessage } from '../types';

interface ChromeBrowserWindowProps {
  messages: ChatMessage[];
  onInterceptAndSend: (rawInput: string) => void;
  isProcessing: boolean;
  onClearChat: () => void;
  onSwitchToSoc?: () => void;
  socAlertCount?: number;
  isSplit?: boolean;
  onMaximize?: () => void;
}

export const ChromeBrowserWindow: React.FC<ChromeBrowserWindowProps> = ({
  messages,
  onInterceptAndSend,
  isProcessing,
  onClearChat,
  onSwitchToSoc,
  socAlertCount = 0,
  isSplit = false,
  onMaximize,
}) => {
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true);
  const [showExtensionInfo, setShowExtensionInfo] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('https://portal.nexuscorp.internal/operations/billing');
  const [activeTab, setActiveTab] = useState<'nexus' | 'datadog' | 'jira'>('nexus');

  const handleTabClick = (tab: 'nexus' | 'datadog' | 'jira') => {
    setActiveTab(tab);
    if (tab === 'nexus') {
      setCurrentUrl('https://portal.nexuscorp.internal/operations/billing');
    } else if (tab === 'datadog') {
      setCurrentUrl('https://app.datadoghq.com/dashboard/prod-cluster');
    } else {
      setCurrentUrl('https://nexuscorp.atlassian.net/jira/software/projects/OPS');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#E8E3DA] border-r border-[#D9D2C5] overflow-hidden select-none">
      {/* 1. CHROME WINDOW TOP BAR & TABS */}
      <div className="bg-[#DFD8CC] pt-2 px-3 flex items-center justify-between border-b border-[#CCC5B8] shrink-0">
        {/* Left: Window Control Dots & Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
          {/* Mac-style Window Controls */}
          <div className="flex items-center gap-1.5 pr-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] shadow-2xs inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] shadow-2xs inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] shadow-2xs inline-block"></span>
          </div>

          {/* Chrome Tabs */}
          <div className="flex items-center gap-1">
            {/* Tab 1: Nexus Internal Portal (Active) */}
            <div
              onClick={() => handleTabClick('nexus')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-xs cursor-pointer transition-all ${
                activeTab === 'nexus'
                  ? 'bg-[#FAF8F5] text-[#2D2A26] font-semibold shadow-xs'
                  : 'bg-transparent text-[#78716C] hover:bg-[#D5CEBF]'
              }`}
            >
              <div className="w-3.5 h-3.5 rounded bg-[#2D2A26] text-white flex items-center justify-center text-[9px] font-bold">
                N
              </div>
              <span className="truncate max-w-[140px] sm:max-w-[180px]">Nexus Internal Portal</span>
              <button
                className="opacity-60 hover:opacity-100 p-0.5"
                onClick={(e) => e.stopPropagation()}
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            {/* Tab 2: Datadog */}
            <div
              onClick={() => handleTabClick('datadog')}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-xs cursor-pointer transition-all ${
                activeTab === 'datadog'
                  ? 'bg-[#FAF8F5] text-[#2D2A26] font-semibold shadow-xs'
                  : 'bg-transparent text-[#78716C] hover:bg-[#D5CEBF]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span className="truncate max-w-[120px]">Datadog Cloud</span>
            </div>

            {/* Tab 3: Jira */}
            <div
              onClick={() => handleTabClick('jira')}
              className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-xs cursor-pointer transition-all ${
                activeTab === 'jira'
                  ? 'bg-[#FAF8F5] text-[#2D2A26] font-semibold shadow-xs'
                  : 'bg-transparent text-[#78716C] hover:bg-[#D5CEBF]'
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-[#0052CC]"></div>
              <span className="truncate max-w-[100px]">Jira - OPS</span>
            </div>

            {/* New Tab Button */}
            <button className="p-1 rounded-full hover:bg-[#D5CEBF] text-[#78716C]">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Tab Bar Indicator */}
        <div className="flex items-center gap-1 text-[11px] text-[#78716C] pr-1">
          <span className="hidden lg:inline text-[10px] font-medium px-2 py-0.5 bg-[#D5CEBF] rounded-full text-[#44403C]">
            Employee Workstation &bull; Chrome v128
          </span>
        </div>
      </div>

      {/* 2. CHROME NAVIGATION & TOOLBAR */}
      <div className="bg-[#FAF8F5] px-3 py-2 flex items-center justify-between gap-2 border-b border-[#E5DFD5] shrink-0">
        {/* Navigation Buttons */}
        <div className="flex items-center gap-1 text-[#57534E]">
          <button className="p-1.5 rounded-full hover:bg-[#EAE2D5] text-[#A8A29E] cursor-not-allowed">
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button className="p-1.5 rounded-full hover:bg-[#EAE2D5] text-[#A8A29E] cursor-not-allowed">
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {}}
            className="p-1.5 rounded-full hover:bg-[#EAE2D5] text-[#57534E]"
            title="Reload Page"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Omnibox / Address Bar */}
        <div className="flex-1 max-w-2xl bg-white border border-[#DDD5C9] rounded-full px-3 py-1 flex items-center justify-between text-xs shadow-2xs">
          <div className="flex items-center gap-2 overflow-hidden">
            <Lock className="w-3 h-3 text-[#15803D] shrink-0" />
            <span className="font-mono text-[11px] text-[#44403C] truncate">{currentUrl}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#A8A29E]">
            <Star className="w-3.5 h-3.5 hover:text-[#D97706] cursor-pointer" />
          </div>
        </div>

        {/* Chrome Extension & Side Panel Toolbar */}
        <div className="flex items-center gap-1.5 relative">
          {/* CY002 Guard Extension Icon in Chrome Toolbar */}
          <div className="relative">
            <button
              onClick={() => setShowExtensionInfo(!showExtensionInfo)}
              className="flex items-center gap-1 px-2 py-1 rounded-md bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] hover:bg-[#BBF7D0] transition-colors text-[11px] font-semibold"
              title="CY002 Endpoint Guard Extension (Active)"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
              <span className="hidden sm:inline">CY002 Guard</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-ping"></span>
            </button>

            {/* Extension Info Popup */}
            {showExtensionInfo && (
              <div className="absolute right-0 top-full mt-1.5 w-72 bg-white rounded-xl shadow-lg border border-[#E5DFD5] p-3 z-50 text-xs text-[#2D2A26] animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-[#F5F1EB]">
                  <div className="flex items-center gap-1.5 font-bold text-[#15803D]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>CY002 Endpoint Guard</span>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#DCFCE7] text-[#166534] font-semibold">
                    v2.4 Active
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] leading-relaxed mb-2">
                  Hooked into this browser session. Automatically intercepts and sanitizes sensitive credentials before outbound transmission to AI side panels.
                </p>
                <div className="text-[10px] bg-[#FAF8F5] p-2 rounded-lg border border-[#EAE2D5] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Status:</span>
                    <span className="font-semibold text-[#15803D]">Mask &amp; Allow Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Protected Host:</span>
                    <span className="font-mono text-[#44403C]">*.internal, *.openai.com</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick SOC Monitor Link */}
          {onSwitchToSoc && (
            <button
              onClick={onSwitchToSoc}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#F5F1EB] hover:bg-[#EAE2D5] border border-[#DDD3C4] text-[#44403C] transition-colors shadow-2xs"
              title="Open Security Operations Console to monitor live telemetry"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
              <span className="hidden sm:inline">SOC Monitor</span>
              {socAlertCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-[#DC2626] text-white text-[10px] font-bold">
                  {socAlertCount}
                </span>
              )}
            </button>
          )}

          {/* Chrome AI Side Panel Toggle Button */}
          <button
            onClick={() => setIsSidePanelOpen(!isSidePanelOpen)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border transition-all ${
              isSidePanelOpen
                ? 'bg-[#2D2A26] text-white border-[#2D2A26]'
                : 'bg-white text-[#2D2A26] border-[#DDD5C9] hover:bg-[#FAF7F2]'
            }`}
            title="Toggle AI Side Panel"
          >
            <PanelRight className="w-3.5 h-3.5" />
            <Sparkles className="w-3 h-3 text-[#4ADE80]" />
            <span className="hidden md:inline">{isSidePanelOpen ? 'AI Side Panel' : 'Open AI'}</span>
          </button>

          {/* Maximize Button when in Split View */}
          {isSplit && onMaximize && (
            <button
              onClick={onMaximize}
              className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-white hover:bg-[#F3EFEA] text-[#44403C] border border-[#DDD5C9] transition-colors shadow-2xs"
              title="Maximize Employee Browser to full screen"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Maximize</span>
            </button>
          )}

          {/* Employee Avatar */}
          <div className="w-6 h-6 rounded-full bg-[#2D2A26] text-white flex items-center justify-center text-[10px] font-bold">
            S
          </div>

          {/* 3-dots Menu */}
          <button className="p-1 text-[#78716C] hover:text-[#2D2A26]">
            <MoreVertical className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3. CHROME BOOKMARKS BAR (Compact) */}
      <div className="bg-[#FAF8F5] px-4 py-1 flex items-center gap-4 text-[11px] text-[#78716C] border-b border-[#E5DFD5] shrink-0 overflow-x-auto no-scrollbar">
        <span
          onClick={() => handleTabClick('nexus')}
          className="hover:text-[#2D2A26] cursor-pointer flex items-center gap-1 font-medium text-[#44403C]"
        >
          ⭐ Nexus Ops Portal
        </span>
        <span
          onClick={() => handleTabClick('datadog')}
          className="hover:text-[#2D2A26] cursor-pointer flex items-center gap-1"
        >
          ⭐ Datadog Monitors
        </span>
        <span
          onClick={() => handleTabClick('jira')}
          className="hover:text-[#2D2A26] cursor-pointer flex items-center gap-1"
        >
          ⭐ Jira Sprint 42
        </span>
        <span className="text-[#A8A29E] hidden md:inline">|</span>
        <span className="text-[#A8A29E] hidden md:inline">Internal Bookmarks</span>
      </div>

      {/* 4. CHROME VIEWPORT: Company Website + Docked AI Side Panel */}
      <div className="flex-1 flex flex-row overflow-hidden relative">
        {/* Main Viewport: The Company Web Application */}
        {activeTab === 'nexus' ? (
          <CompanyWebPortal
            onSendToAi={(prompt) => {
              setIsSidePanelOpen(true);
              onInterceptAndSend(prompt);
            }}
            onOpenSidePanel={() => setIsSidePanelOpen(true)}
            isSidePanelOpen={isSidePanelOpen}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#FAF8F5] text-center">
            <Globe className="w-10 h-10 text-[#A8A29E] mb-2" />
            <h4 className="font-bold text-[#2D2A26]">
              {activeTab === 'datadog' ? 'Datadog Cloud Monitors' : 'Jira - OPS Sprint 42'}
            </h4>
            <p className="text-xs text-[#78716C] mt-1 max-w-xs">
              Simulated internal web tab. Switch back to <strong>Nexus Internal Portal</strong> to test customer and cloud secret handling.
            </p>
            <button
              onClick={() => handleTabClick('nexus')}
              className="mt-3 px-3 py-1.5 rounded-lg bg-[#2D2A26] text-white text-xs font-semibold"
            >
              Go to Nexus Internal Portal
            </button>
          </div>
        )}

        {/* AI Side Panel (Docked on the side of the website) */}
        {isSidePanelOpen ? (
          <EmployeeAiSidePanel
            messages={messages}
            onInterceptAndSend={onInterceptAndSend}
            isProcessing={isProcessing}
            onClearChat={onClearChat}
            onClose={() => setIsSidePanelOpen(false)}
          />
        ) : (
          /* Collapsed Floating Side Tab to re-open */
          <button
            onClick={() => setIsSidePanelOpen(true)}
            className="absolute right-0 top-1/3 z-20 bg-[#2D2A26] text-white p-2 rounded-l-xl shadow-md flex flex-col items-center gap-1.5 hover:bg-[#1C1A18] transition-all"
            title="Open AI Assistant Side Panel"
          >
            <Sparkles className="w-4 h-4 text-[#4ADE80]" />
            <span className="text-[10px] font-semibold [writing-mode:vertical-rl] rotate-180 py-1 tracking-wider">
              AI SIDE PANEL
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
