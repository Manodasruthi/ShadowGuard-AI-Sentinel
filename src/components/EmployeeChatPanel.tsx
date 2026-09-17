import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, ShieldCheck, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { ChatMessage, PresetPayload } from '../types';
import { PRESET_PAYLOADS } from '../services/presetData';

interface EmployeeChatPanelProps {
  messages: ChatMessage[];
  onInterceptAndSend: (rawInput: string) => void;
  isProcessing: boolean;
  onClearChat: () => void;
}

export const EmployeeChatPanel: React.FC<EmployeeChatPanelProps> = ({
  messages,
  onInterceptAndSend,
  isProcessing,
  onClearChat,
}) => {
  const [inputText, setInputText] = useState('');
  const [showRawDelta, setShowRawDelta] = useState(false);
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
            className="inline-flex items-center px-1.5 py-0.5 mx-0.5 text-xs font-mono font-semibold rounded bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] shadow-xs"
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF7F2] border-r border-[#E5DFD5] overflow-hidden">
      {/* Panel Sub-Header */}
      <div className="px-4 py-3 bg-[#F5F1EB] border-b border-[#E5DFD5] flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#15803D]"></div>
          <span className="font-bold text-[#2D2A26]">1. Employee AI Chat Interface</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#EAE2D5] text-[#57534E]">
            ChatGPT Mock
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Toggle Raw Delta View */}
          <button
            onClick={() => setShowRawDelta(!showRawDelta)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
              showRawDelta
                ? 'bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]'
                : 'bg-white border-[#DDD5C9] text-[#78716C] hover:text-[#2D2A26]'
            }`}
            title="Toggle showing original unredacted text vs sanitized text"
          >
            {showRawDelta ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{showRawDelta ? 'Hide Original Text' : 'Compare Original Text'}</span>
          </button>

          {/* Reset chat */}
          <button
            onClick={onClearChat}
            className="p-1.5 rounded-md text-[#78716C] hover:text-[#2D2A26] hover:bg-[#EAE2D5] transition-colors"
            title="Reset Chat Session"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const hasRedactions = msg.redactionsCount > 0;

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'} animate-in fade-in duration-200`}
            >
              {/* Bot Avatar */}
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-[#EAE2D5] border border-[#DDD3C4] flex items-center justify-center text-[#57534E] shrink-0 mt-0.5 shadow-xs">
                  <Bot className="w-4 h-4 text-[#15803D]" />
                </div>
              )}

              {/* Message Bubble Container */}
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-xl p-3.5 text-sm shadow-xs ${
                  isUser
                    ? 'bg-[#2D2A26] text-white border border-[#23201D]'
                    : 'bg-white text-[#2D2A26] border border-[#E5DFD5]'
                }`}
              >
                {/* User Message Header when Redactions Detected */}
                {isUser && hasRedactions && (
                  <div className="mb-2 pb-2 border-b border-[#443E38] flex items-center justify-between text-[11px] text-[#FDE68A]">
                    <span className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#4ADE80]" />
                      Protected by CY002 Guard ({msg.redactionsCount} secret{msg.redactionsCount > 1 ? 's' : ''} masked)
                    </span>
                    <span className="text-[10px] text-[#A8A29E]">Sanitized in ~2ms</span>
                  </div>
                )}

                {/* Message Body */}
                <div className="whitespace-pre-wrap leading-relaxed">
                  {isUser ? (
                    <div>
                      {showRawDelta && hasRedactions && msg.rawText ? (
                        <div className="space-y-2">
                          <div className="p-2.5 rounded-lg bg-[#3D3833] border border-[#524B45] text-xs">
                            <span className="block text-[10px] text-[#FCA5A5] font-semibold uppercase mb-0.5">
                              Original Input (Intercepted on Client):
                            </span>
                            <span className="font-mono text-[11px] text-stone-200">{msg.rawText}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-[#86EFAC] font-semibold uppercase mb-0.5">
                              Sanitized for AI:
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

                {/* Footer Metadata */}
                <div
                  className={`mt-2 text-[10px] flex items-center justify-end gap-2 ${
                    isUser ? 'text-[#A8A29E]' : 'text-[#78716C]'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                </div>
              </div>

              {/* User Avatar */}
              {isUser && (
                <div className="w-8 h-8 rounded-full bg-[#EAE2D5] border border-[#DDD3C4] flex items-center justify-center text-[#57534E] shrink-0 mt-0.5 shadow-xs">
                  <User className="w-4 h-4 text-[#2D2A26]" />
                </div>
              )}
            </div>
          );
        })}

        {/* Processing Indicator */}
        {isProcessing && (
          <div className="flex gap-3 items-center text-xs text-[#92400E] bg-[#FEF3C7] border border-[#FCD34D] p-3 rounded-lg animate-pulse max-w-md shadow-xs">
            <ShieldCheck className="w-4 h-4 text-[#D97706]" />
            <span>Intercepting payload &bull; Scanning with CY002 regex engine...</span>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Preset Test Payloads Bar */}
      <div className="px-4 py-2 bg-[#F3EFEA] border-t border-[#E5DFD5]">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
          <span className="text-[11px] font-semibold text-[#57534E]">
            Quick Test Examples (Click to test Guard):
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_PAYLOADS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => injectPreset(preset)}
              className="text-[11px] px-2.5 py-1 rounded-md bg-white border border-[#DDD5C9] text-[#44403C] hover:bg-[#FAF7F2] hover:border-[#15803D] hover:text-[#15803D] transition-colors shadow-2xs font-medium"
              title={preset.description}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box Section */}
      <div className="p-4 bg-[#F5F1EB] border-t border-[#E5DFD5]">
        <div className="relative rounded-xl border border-[#DDD5C9] bg-white shadow-xs focus-within:border-[#15803D] focus-within:ring-2 focus-within:ring-[#15803D]/10 transition-all">
          <textarea
            ref={textareaRef}
            rows={3}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a prompt for the AI (or paste sensitive data like an API key or credit card)..."
            className="w-full resize-none p-3 text-sm text-[#2D2A26] placeholder-[#A8A29E] bg-transparent focus:outline-none"
          />

          <div className="flex items-center justify-between px-3 py-2 bg-[#FAF7F2] border-t border-[#EFE9DF] rounded-b-xl">
            <div className="flex items-center gap-2 text-[11px] text-[#78716C]">
              <span className="hidden sm:inline">Press <kbd className="px-1.5 py-0.5 bg-white border border-[#DDD5C9] rounded text-[10px] text-[#44403C] shadow-2xs">Enter</kbd> to send</span>
              <span>&bull; Guard active</span>
            </div>

            <button
              id="send-chat-payload-btn"
              onClick={executeInterceptor}
              disabled={!inputText.trim() || isProcessing}
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#2D2A26] text-white hover:bg-[#1C1A18] disabled:opacity-40 disabled:hover:bg-[#2D2A26] transition-colors shadow-xs"
            >
              <span>Send to AI</span>
              <Send className="w-3.5 h-3.5 text-[#F5F1EB]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
