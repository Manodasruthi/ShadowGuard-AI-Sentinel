import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  ShieldCheck,
  Eye,
  EyeOff,
  RotateCcw,
  X,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { ChatMessage, PresetPayload } from '../types';
import { PRESET_PAYLOADS } from '../services/presetData';

interface EmployeeAiSidePanelProps {
  messages: ChatMessage[];
  onInterceptAndSend: (rawInput: string) => void;
  isProcessing: boolean;
  onClearChat: () => void;
  onClose: () => void;
}

export const EmployeeAiSidePanel: React.FC<EmployeeAiSidePanelProps> = ({
  messages,
  onInterceptAndSend,
  isProcessing,
  onClearChat,
  onClose,
}) => {
  const [inputText, setInputText] = useState('');
  const [showRawDelta, setShowRawDelta] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  const executeInterceptor = () => {
    const trimmed = inputText.trim();
    if (!trimmed || isProcessing) return;

    onInterceptAndSend(trimmed);
    setInputText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      executeInterceptor();
    }
  };

  const injectPreset = (payload: PresetPayload) => {
    setInputText(payload.prompt);
    textareaRef.current?.focus();
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\[REDACTED_[A-Z_]+\])/g);
    return parts.map((part, i) => {
      if (part.startsWith('[REDACTED_') && part.endsWith(']')) {
        return (
          <span
            key={i}
            className="inline-flex items-center px-1.5 py-0.5 mx-0.5 text-xs font-mono font-semibold rounded bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] shadow-2xs"
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <aside
      className={`flex flex-col h-full bg-[#FAF7F2] border-l border-[#E5DFD5] transition-all duration-200 z-10 select-text ${
        isExpanded ? 'w-full md:w-[480px]' : 'w-full sm:w-[360px] lg:w-[380px]'
      }`}
    >
      {/* Side Panel Header */}
      <div className="px-3.5 py-2.5 bg-[#F5F1EB] border-b border-[#E5DFD5] flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#2D2A26] text-white flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#4ADE80]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#2D2A26] text-xs">AI Assistant</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded font-medium bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]">
                CY002 Active
              </span>
            </div>
            <span className="text-[10px] text-[#78716C] block leading-none">Chrome Side Panel</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Compare Original Toggle */}
          <button
            onClick={() => setShowRawDelta(!showRawDelta)}
            className={`p-1.5 rounded-md border text-xs transition-colors ${
              showRawDelta
                ? 'bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]'
                : 'bg-white border-[#DDD5C9] text-[#78716C] hover:text-[#2D2A26]'
            }`}
            title="Toggle showing original unredacted text vs sanitized text"
          >
            {showRawDelta ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>

          {/* Expand/Collapse Width */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="hidden sm:block p-1.5 rounded-md bg-white border border-[#DDD5C9] text-[#78716C] hover:text-[#2D2A26] transition-colors"
            title={isExpanded ? 'Standard width' : 'Expand panel width'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          {/* Reset Chat */}
          <button
            onClick={onClearChat}
            className="p-1.5 rounded-md bg-white border border-[#DDD5C9] text-[#78716C] hover:text-[#2D2A26] transition-colors"
            title="Clear Chat History"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Close Side Panel */}
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-[#78716C] hover:text-[#2D2A26] hover:bg-[#EAE2D5] transition-colors"
            title="Close Side Panel"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 text-xs">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const hasRedactions = msg.redactionsCount > 0;

          return (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'} animate-in fade-in duration-150`}
            >
              {!isUser && (
                <div className="w-6 h-6 rounded-full bg-[#EAE2D5] border border-[#DDD3C4] flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5 text-[#15803D]" />
                </div>
              )}

              <div
                className={`max-w-[90%] rounded-xl p-3 shadow-2xs ${
                  isUser
                    ? 'bg-[#2D2A26] text-white border border-[#23201D]'
                    : 'bg-white text-[#2D2A26] border border-[#E5DFD5]'
                }`}
              >
                {/* Header when redactions are triggered */}
                {isUser && hasRedactions && (
                  <div className="mb-1.5 pb-1.5 border-b border-[#443E38] flex items-center justify-between text-[10px] text-[#FDE68A]">
                    <span className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="w-3 h-3 text-[#4ADE80]" />
                      Protected by CY002 ({msg.redactionsCount} secret{msg.redactionsCount > 1 ? 's' : ''} masked)
                    </span>
                    <span className="text-[#A8A29E]">~2ms</span>
                  </div>
                )}

                <div className="whitespace-pre-wrap leading-relaxed">
                  {isUser ? (
                    <div>
                      {showRawDelta && hasRedactions && msg.rawText ? (
                        <div className="space-y-1.5">
                          <div className="p-2 rounded bg-[#3D3833] border border-[#524B45] text-[11px]">
                            <span className="block text-[9px] text-[#FCA5A5] font-semibold uppercase mb-0.5">
                              Raw Typed (Intercepted on Client):
                            </span>
                            <span className="font-mono text-[10px] text-stone-200">{msg.rawText}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-[#86EFAC] font-semibold uppercase mb-0.5">
                              Sanitized to AI:
                            </span>
                            {renderFormattedText(msg.renderedText)}
                          </div>
                        </div>
                      ) : (
                        renderFormattedText(msg.renderedText)
                      )}
                    </div>
                  ) : (
                    <div className="text-[#38332E]">{msg.renderedText}</div>
                  )}
                </div>

                <div
                  className={`mt-1.5 text-[9px] flex items-center justify-end ${
                    isUser ? 'text-[#A8A29E]' : 'text-[#78716C]'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                </div>
              </div>

              {isUser && (
                <div className="w-6 h-6 rounded-full bg-[#EAE2D5] border border-[#DDD3C4] flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5 text-[#2D2A26]" />
                </div>
              )}
            </div>
          );
        })}

        {isProcessing && (
          <div className="flex gap-2 items-center text-[11px] text-[#92400E] bg-[#FEF3C7] border border-[#FCD34D] p-2.5 rounded-lg animate-pulse">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Scanning payload with local CY002 regex engine...</span>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Preset Quick Chips */}
      <div className="px-3 py-2 bg-[#F3EFEA] border-t border-[#E5DFD5]">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-semibold text-[#57534E]">Quick Test Exfiltrations:</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {PRESET_PAYLOADS.slice(0, 4).map((preset) => (
            <button
              key={preset.id}
              onClick={() => injectPreset(preset)}
              className="text-[10px] px-2 py-0.5 rounded bg-white border border-[#DDD5C9] text-[#44403C] hover:bg-[#FAF7F2] hover:border-[#15803D] hover:text-[#15803D] transition-colors shadow-2xs font-medium"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="p-3 bg-[#F5F1EB] border-t border-[#E5DFD5]">
        <div className="rounded-xl border border-[#DDD5C9] bg-white shadow-2xs focus-within:border-[#15803D] focus-within:ring-1 focus-within:ring-[#15803D]/20 transition-all">
          <textarea
            ref={textareaRef}
            rows={2}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI or paste company data..."
            className="w-full resize-none p-2.5 text-xs text-[#2D2A26] placeholder-[#A8A29E] bg-transparent focus:outline-none"
          />

          <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#FAF7F2] border-t border-[#EFE9DF] rounded-b-xl">
            <span className="text-[10px] text-[#78716C]">
              Enter sends &bull; CY002 active
            </span>

            <button
              id="send-sidepanel-ai-btn"
              onClick={executeInterceptor}
              disabled={!inputText.trim() || isProcessing}
              className="flex items-center gap-1 px-3 py-1 text-[11px] font-semibold rounded-md bg-[#2D2A26] text-white hover:bg-[#1C1A18] disabled:opacity-40 disabled:hover:bg-[#2D2A26] transition-colors shadow-2xs"
            >
              <span>Send</span>
              <Send className="w-3 h-3 text-[#F5F1EB]" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
