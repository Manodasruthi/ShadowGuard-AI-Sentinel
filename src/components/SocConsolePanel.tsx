import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Zap,
  Filter,
  Trash2,
  Download,
  Search,
  CheckCircle2,
  Clock,
  Layers,
  ArrowUpRight,
  Eye,
  Laptop,
  Maximize2,
} from 'lucide-react';
import { SocAlertEvent, ThreatLevel } from '../types';

interface SocConsolePanelProps {
  events: SocAlertEvent[];
  onSelectEvent: (event: SocAlertEvent) => void;
  onClearEvents: () => void;
  onSwitchToEmployee?: () => void;
  isSplit?: boolean;
  onMaximize?: () => void;
}

export const SocConsolePanel: React.FC<SocConsolePanelProps> = ({
  events,
  onSelectEvent,
  onClearEvents,
  onSwitchToEmployee,
  isSplit,
  onMaximize,
}) => {
  const [filterThreat, setFilterThreat] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Calculations for Metrics
  const totalIntercepts = events.length;
  const highThreats = events.filter((e) => e.threatLevel === 'HIGH' || e.threatLevel === 'CRITICAL').length;
  const mediumThreats = events.filter((e) => e.threatLevel === 'MEDIUM').length;
  const totalRedactions = events.reduce((acc, curr) => acc + curr.detections.length, 0);

  const avgLatency =
    events.length > 0
      ? (events.reduce((acc, curr) => acc + curr.inspectionTimeMs, 0) / events.length).toFixed(1)
      : '0.0';

  // Filter events
  const filteredEvents = events.filter((evt) => {
    if (filterThreat !== 'ALL' && evt.threatLevel !== filterThreat) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchId = evt.id.toLowerCase().includes(q);
      const matchDetection = evt.detections.some(
        (d) =>
          d.ruleName.toLowerCase().includes(q) ||
          d.maskedSnippet.toLowerCase().includes(q) ||
          d.replacementTag.toLowerCase().includes(q)
      );
      const matchPayload = evt.scrubbedPayload.toLowerCase().includes(q);
      return matchId || matchDetection || matchPayload;
    }
    return true;
  });

  const exportTelemetryJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(events, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `cy002-soc-telemetry-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const formatTime = (ts: string) => {
    try {
      const d = new Date(ts);
      if (!isNaN(d.getTime())) {
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }
      return ts;
    } catch {
      return ts;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF7F2] overflow-hidden font-sans">
      {/* SOC Top Bar */}
      <div className="px-4 py-3 bg-[#F5F1EB] border-b border-[#E5DFD5] flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#DC2626] animate-pulse"></div>
          <span className="font-bold text-[#2D2A26]">Centralized Security Console (SOC)</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#EAE2D5] text-[#57534E]">
            Live Telemetry
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onSwitchToEmployee && (
            <button
              onClick={onSwitchToEmployee}
              className="flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold bg-[#2D2A26] text-white hover:bg-[#1C1A18] transition-colors shadow-2xs"
              title="Switch to Employee Chrome Browser to test a prompt"
            >
              <Laptop className="w-3.5 h-3.5 text-[#86EFAC]" />
              <span>Go to Employee Browser</span>
            </button>
          )}

          {isSplit && onMaximize && (
            <button
              onClick={onMaximize}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-white hover:bg-[#F3EFEA] text-[#44403C] border border-[#DDD5C9] transition-colors shadow-2xs"
              title="Maximize SOC Monitor"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Maximize</span>
            </button>
          )}

          <button
            onClick={exportTelemetryJson}
            disabled={events.length === 0}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-white hover:bg-[#F3EFEA] text-[#44403C] disabled:opacity-40 border border-[#DDD5C9] transition-colors shadow-2xs"
            title="Export SOC logs to JSON"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export JSON</span>
          </button>

          <button
            onClick={onClearEvents}
            disabled={events.length === 0}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-white hover:bg-[#FEE2E2] text-[#78716C] hover:text-[#991B1B] disabled:opacity-40 border border-[#DDD5C9] transition-colors shadow-2xs"
            title="Clear all alerts"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="p-4 grid grid-cols-2 lg:grid-cols-4 gap-3 bg-[#F3EFEA] border-b border-[#E5DFD5]">
        {/* Card 1: Inspected Prompts */}
        <div className="bg-white p-3 rounded-xl border border-[#E5DFD5] shadow-xs">
          <div className="flex items-center justify-between text-[#78716C] text-[11px] font-medium mb-1">
            <span>Prompts Inspected</span>
            <Layers className="w-3.5 h-3.5 text-[#57534E]" />
          </div>
          <div className="text-xl font-bold text-[#2D2A26]">{totalIntercepts}</div>
          <div className="text-[10px] text-[#78716C] mt-0.5">100% Client-Side</div>
        </div>

        {/* Card 2: Threats Blocked */}
        <div className="bg-white p-3 rounded-xl border border-[#E5DFD5] shadow-xs">
          <div className="flex items-center justify-between text-[#78716C] text-[11px] font-medium mb-1">
            <span>Threats Neutralized</span>
            <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
          </div>
          <div className="text-xl font-bold text-[#DC2626]">{highThreats + mediumThreats}</div>
          <div className="text-[10px] text-[#78716C] mt-0.5">{highThreats} high, {mediumThreats} med</div>
        </div>

        {/* Card 3: Masked Tokens */}
        <div className="bg-white p-3 rounded-xl border border-[#E5DFD5] shadow-xs">
          <div className="flex items-center justify-between text-[#78716C] text-[11px] font-medium mb-1">
            <span>Secrets Masked</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
          </div>
          <div className="text-xl font-bold text-[#15803D]">{totalRedactions}</div>
          <div className="text-[10px] text-[#78716C] mt-0.5">Mask &amp; Allow Policy</div>
        </div>

        {/* Card 4: Avg Speed */}
        <div className="bg-white p-3 rounded-xl border border-[#E5DFD5] shadow-xs">
          <div className="flex items-center justify-between text-[#78716C] text-[11px] font-medium mb-1">
            <span>Average Latency</span>
            <Zap className="w-3.5 h-3.5 text-[#D97706]" />
          </div>
          <div className="text-xl font-bold text-[#2D2A26]">{avgLatency} ms</div>
          <div className="text-[10px] text-[#78716C] mt-0.5">Zero browser lag</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="px-4 py-2.5 bg-[#FAF7F2] border-b border-[#E5DFD5] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-[#78716C]" />
          <span className="font-semibold text-[#57534E] text-[11px] mr-1">Filter:</span>
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'CLEAN'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterThreat(lvl)}
              className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
                filterThreat === lvl
                  ? 'bg-[#2D2A26] text-white shadow-2xs'
                  : 'bg-white border border-[#DDD5C9] text-[#78716C] hover:text-[#2D2A26]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-[#A8A29E]" />
          <input
            type="text"
            placeholder="Search alerts or rules..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 pr-3 py-1 text-xs rounded-md bg-white border border-[#DDD5C9] text-[#2D2A26] placeholder-[#A8A29E] focus:outline-none focus:border-[#15803D]"
          />
        </div>
      </div>

      {/* Live Alerts List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredEvents.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-[#78716C]">
            <CheckCircle2 className="w-10 h-10 text-[#16A34A] mb-2" />
            <p className="font-semibold text-sm text-[#2D2A26]">No Alerts Matching Filter</p>
            <p className="text-xs text-[#78716C] max-w-sm mt-1">
              Send a test message from the Employee Chat on the left to see live data inspection and exfiltration protection.
            </p>
          </div>
        ) : (
          filteredEvents.map((evt) => {
            const isHigh = evt.threatLevel === 'HIGH' || evt.threatLevel === 'CRITICAL';
            const isMedium = evt.threatLevel === 'MEDIUM';
            const isClean = evt.threatLevel === 'CLEAN';

            return (
              <div
                key={evt.id}
                onClick={() => onSelectEvent(evt)}
                className="bg-white rounded-xl border border-[#E5DFD5] hover:border-[#15803D] p-3.5 shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        isHigh
                          ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                          : isMedium
                          ? 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]'
                          : 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                      }`}
                    >
                      {evt.threatLevel}
                    </span>
                    <span className="text-xs font-semibold text-[#2D2A26]">{evt.id}</span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-[#78716C]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#A8A29E]" />
                      {formatTime(evt.timestamp)}
                    </span>
                    <span className="font-medium text-[#15803D] bg-[#F0FDF4] px-1.5 py-0.5 rounded text-[10px]">
                      {evt.inspectionTimeMs}ms
                    </span>
                  </div>
                </div>

                {/* Plain English Summary */}
                <div className="text-xs text-[#44403C] mb-2 leading-relaxed">
                  {isClean ? (
                    <span className="text-[#166534] font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Clean prompt &bull; No sensitive items detected. Sent safely to AI.
                    </span>
                  ) : (
                    <div>
                      <span className="font-semibold text-[#991B1B]">
                        Found {evt.detections.length} sensitive item{evt.detections.length > 1 ? 's' : ''}:
                      </span>{' '}
                      {evt.detections.map((d) => d.ruleName).join(', ')}
                    </div>
                  )}
                </div>

                {/* Detected Badges */}
                {evt.detections.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {evt.detections.map((det, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#DDD5C9] text-[10px] text-[#57534E]"
                      >
                        <span className="font-semibold text-[#2D2A26]">{det.ruleName}</span>
                        <span className="text-[#A8A29E]">&rarr;</span>
                        <code className="text-[#991B1B] font-mono">{det.replacementTag}</code>
                      </span>
                    ))}
                  </div>
                )}

                {/* Card Action Link */}
                <div className="flex items-center justify-between pt-2 border-t border-[#F3EFEA] text-[11px]">
                  <span className="text-[#78716C]">Policy: Mask &amp; Allow</span>
                  <button className="flex items-center gap-1 text-[#15803D] group-hover:text-[#166534] font-semibold">
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Before &amp; After Comparison</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
