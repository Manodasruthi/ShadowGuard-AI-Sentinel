import { useState } from 'react';
import { Header } from './components/Header';
import { HowItWorksGuide } from './components/HowItWorksGuide';
import { PipelineVisualizer } from './components/PipelineVisualizer';
import { ChromeBrowserWindow } from './components/ChromeBrowserWindow';
import { SocConsolePanel } from './components/SocConsolePanel';
import { PayloadInspectorModal } from './components/PayloadInspectorModal';
import { StandaloneExportModal } from './components/StandaloneExportModal';
import { ChatMessage, SocAlertEvent } from './types';
import { scrubInput, generateMockAiResponse } from './services/scrubberEngine';
import { soundFX } from './services/soundFx';
import { ShieldAlert, ArrowRight, X } from 'lucide-react';

export default function App() {
  const [showGuide, setShowGuide] = useState(false);
  const [viewMode, setViewMode] = useState<'employee' | 'soc' | 'split'>('employee');
  const [lastToast, setLastToast] = useState<{ id: string; rule: string; count: number } | null>(null);

  // Initial chat history simulating employee engaging with Shadow AI
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init_msg_1',
      sender: 'assistant',
      timestamp: '10:42:01',
      renderedText: `Hello! I am your AI assistant. How can I help you today?
(Your connection is safeguarded by the CY002 Endpoint Guard: any passwords, credit cards, or API keys you paste are automatically masked before reaching the AI model).`,
      wasIntercepted: false,
      redactionsCount: 0,
    },
  ]);

  // Initial SOC alerts feed
  const [socEvents, setSocEvents] = useState<SocAlertEvent[]>([
    {
      id: 'EVT-90412',
      timestamp: new Date(Date.now() - 120000).toISOString(),
      sourceEndpoint: 'WKSTN-DEV-7419',
      employeeId: 'usr_8492 (DevOps Eng)',
      destinationApp: 'Shadow AI (Public LLM)',
      threatLevel: 'HIGH',
      actionTaken: 'REDACTED & ALLOWED',
      inspectionTimeMs: 1.8,
      detections: [
        {
          ruleId: 'RULE_AWS_ACCESS_KEY',
          ruleName: 'AWS Access Key ID',
          category: 'CREDENTIALS',
          threatLevel: 'HIGH',
          originalText: 'AKIAIOSFODNN7EXAMPLE',
          maskedSnippet: 'AKIA****************MPLE',
          replacementTag: '[REDACTED_AWS_KEY]',
          index: 48,
        },
      ],
      rawPayload: 'Deploy this ECS cluster with AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE and review security groups.',
      scrubbedPayload: 'Deploy this ECS cluster with AWS_ACCESS_KEY_ID=[REDACTED_AWS_KEY] and review security groups.',
      clientIp: '10.240.14.88',
    },
  ]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [lastThreatLevel, setLastThreatLevel] = useState<string | null>('HIGH');
  const [lastLatency, setLastLatency] = useState<number | null>(1.8);
  const [selectedEvent, setSelectedEvent] = useState<SocAlertEvent | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Core Mechanic: Intercept user input BEFORE rendering in chat or network egress
  const handleInterceptAndSend = (rawInput: string) => {
    setIsProcessing(true);

    // STEP 1 & 2: Pass through Inline Regex Scrubber (CY002 Guard Engine)
    const result = scrubInput(rawInput);
    const hasRedactions = result.matches.length > 0;

    // Audio cue
    if (hasRedactions) {
      soundFX.playInterceptAlert();
    } else {
      soundFX.playCleanPing();
    }

    setLastThreatLevel(result.threatLevel);
    setLastLatency(result.inspectionTimeMs);

    const eventId = `EVT-${Math.floor(10000 + Math.random() * 90000)}`;
    const nowTimeStr = new Date().toTimeString().split(' ')[0];

    // STEP 3: Push live log to SOC Security Console (Component 3)
    const newSocEvent: SocAlertEvent = {
      id: eventId,
      timestamp: result.timestamp,
      sourceEndpoint: 'WKSTN-FIN-8842',
      employeeId: 'usr_3914 (FinTech Analyst)',
      destinationApp: 'Shadow AI (api.openai.com proxy)',
      threatLevel: result.threatLevel,
      actionTaken: hasRedactions ? 'REDACTED & ALLOWED' : 'INSPECTED & ALLOWED',
      inspectionTimeMs: result.inspectionTimeMs,
      detections: result.matches,
      rawPayload: rawInput,
      scrubbedPayload: result.scrubbedInput,
      clientIp: '10.240.12.92',
    };

    setSocEvents((prev) => [newSocEvent, ...prev]);

    if (hasRedactions) {
      setLastToast({
        id: eventId,
        rule: result.matches[0].ruleName,
        count: result.matches.length,
      });
    }

    // RENDER IN EMPLOYEE CHAT: The employee sees the sanitized message
    const userMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      timestamp: nowTimeStr,
      rawText: rawInput,
      renderedText: result.scrubbedInput,
      wasIntercepted: hasRedactions,
      redactionsCount: result.matches.length,
      eventId,
    };

    setMessages((prev) => [...prev, userMessage]);

    // SIMULATE SHADOW AI RESPONSE (Responding strictly to the scrubbed input)
    setTimeout(() => {
      const aiReplyText = generateMockAiResponse(result.scrubbedInput, hasRedactions);
      const assistantMessage: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toTimeString().split(' ')[0],
        renderedText: aiReplyText,
        wasIntercepted: false,
        redactionsCount: 0,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsProcessing(false);
    }, 550);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `init_${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toTimeString().split(' ')[0],
        renderedText: 'Chat session reset. Outbound prompts remain actively monitored by CY002 Endpoint Guard.',
        wasIntercepted: false,
        redactionsCount: 0,
      },
    ]);
  };

  const handleClearSocEvents = () => {
    setSocEvents([]);
  };

  const activeAlertCount = socEvents.filter(
    (e) => e.threatLevel === 'HIGH' || e.threatLevel === 'CRITICAL' || e.threatLevel === 'MEDIUM'
  ).length;

  return (
    <div className="h-screen w-screen flex flex-col bg-[#FAF7F2] text-[#2D2A26] overflow-hidden select-text font-sans">
      {/* Top Header with Mode Switcher */}
      <Header
        onOpenExportModal={() => setIsExportModalOpen(true)}
        activeAlertCount={activeAlertCount}
        onToggleGuide={() => setShowGuide(!showGuide)}
        showGuide={showGuide}
        activeView={viewMode}
        onChangeView={setViewMode}
      />

      {/* Optional "How It Works" guide banner */}
      {showGuide && <HowItWorksGuide onClose={() => setShowGuide(false)} />}

      {/* Real-time Inline Pipeline Visualizer */}
      <PipelineVisualizer
        isProcessing={isProcessing}
        lastThreatLevel={lastThreatLevel}
        lastLatency={lastLatency}
      />

      {/* Interception Alert Banner for Employee Mode */}
      {viewMode === 'employee' && lastToast && (
        <div className="bg-[#FEF2F2] border-b border-[#FCA5A5] px-4 py-2 flex items-center justify-between text-xs text-[#991B1B] animate-in slide-in-from-top-1 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#DC2626] shrink-0" />
            <span className="font-bold">CY002 Interception Notice:</span>
            <span>
              Sensitive {lastToast.rule} was neutralized and masked with [REDACTED] before egress to AI.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setViewMode('soc');
                const evt = socEvents.find((e) => e.id === lastToast.id);
                if (evt) setSelectedEvent(evt);
              }}
              className="font-bold underline hover:text-[#7F1D1D] flex items-center gap-1 cursor-pointer"
            >
              <span>View Security Logs in SOC</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLastToast(null)}
              className="opacity-60 hover:opacity-100 p-0.5"
              title="Dismiss notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN VIEWPORT: Spacious Layout according to selected view mode */}
      <main className="flex-1 flex overflow-hidden">
        {/* VIEW 1: Full-Screen Employee Workstation (Chrome Browser + AI Side Panel) */}
        {viewMode === 'employee' && (
          <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
            <ChromeBrowserWindow
              messages={messages}
              onInterceptAndSend={handleInterceptAndSend}
              isProcessing={isProcessing}
              onClearChat={handleClearChat}
              onSwitchToSoc={() => setViewMode('soc')}
              socAlertCount={activeAlertCount}
            />
          </div>
        )}

        {/* VIEW 2: Full-Screen Security Operations Center (SOC) */}
        {viewMode === 'soc' && (
          <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
            <SocConsolePanel
              events={socEvents}
              onSelectEvent={(evt) => setSelectedEvent(evt)}
              onClearEvents={handleClearSocEvents}
              onSwitchToEmployee={() => setViewMode('employee')}
            />
          </div>
        )}

        {/* VIEW 3: Side-by-Side Split View */}
        {viewMode === 'split' && (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* Left: Chrome Browser */}
            <div className="flex-[1.2] min-w-0 h-full flex flex-col overflow-hidden">
              <ChromeBrowserWindow
                messages={messages}
                onInterceptAndSend={handleInterceptAndSend}
                isProcessing={isProcessing}
                onClearChat={handleClearChat}
                isSplit={true}
                onMaximize={() => setViewMode('employee')}
              />
            </div>

            {/* Right: SOC Console */}
            <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden border-t lg:border-t-0 lg:border-l border-[#E5DFD5]">
              <SocConsolePanel
                events={socEvents}
                onSelectEvent={(evt) => setSelectedEvent(evt)}
                onClearEvents={handleClearSocEvents}
                isSplit={true}
                onMaximize={() => setViewMode('soc')}
              />
            </div>
          </div>
        )}
      </main>

      {/* Forensic Payload Inspector Modal */}
      {selectedEvent && (
        <PayloadInspectorModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}

      {/* Standalone Single-File HTML Export Modal */}
      <StandaloneExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
}
