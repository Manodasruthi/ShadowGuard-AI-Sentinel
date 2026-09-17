export type ThreatLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'CLEAN';

export interface DetectionMatch {
  ruleId: string;
  ruleName: string;
  category: 'CREDENTIALS' | 'PCI' | 'PII' | 'INFRASTRUCTURE';
  threatLevel: ThreatLevel;
  originalText: string;
  maskedSnippet: string;
  replacementTag: string;
  index: number;
}

export interface ScrubberResult {
  rawInput: string;
  scrubbedInput: string;
  matches: DetectionMatch[];
  inspectionTimeMs: number;
  threatLevel: ThreatLevel;
  timestamp: string;
}

export interface SocAlertEvent {
  id: string;
  timestamp: string;
  sourceEndpoint: string;
  employeeId: string;
  destinationApp: string;
  threatLevel: ThreatLevel;
  actionTaken: 'REDACTED & ALLOWED' | 'INSPECTED & ALLOWED';
  inspectionTimeMs: number;
  detections: DetectionMatch[];
  rawPayload: string;
  scrubbedPayload: string;
  clientIp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  timestamp: string;
  rawText?: string;
  renderedText: string;
  wasIntercepted: boolean;
  redactionsCount: number;
  eventId?: string;
}

export interface PresetPayload {
  id: string;
  label: string;
  category: string;
  threatLevel: ThreatLevel;
  prompt: string;
  description: string;
}
