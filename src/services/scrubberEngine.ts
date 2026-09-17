import { DetectionMatch, ScrubberResult, ThreatLevel } from '../types';

interface RegexRule {
  id: string;
  name: string;
  category: 'CREDENTIALS' | 'PCI' | 'PII' | 'INFRASTRUCTURE';
  threatLevel: ThreatLevel;
  pattern: RegExp;
  replacementTag: string;
  maskOriginal: (str: string) => string;
}

export const SCRUBBER_RULES: RegexRule[] = [
  {
    id: 'RULE_AWS_ACCESS_KEY',
    name: 'AWS Access Key ID',
    category: 'CREDENTIALS',
    threatLevel: 'HIGH',
    // 20-character AWS Access Key format starting with AKIA, ASIA, etc.
    pattern: /\b(?:A3T[A-Z0-9]|AKIA|AGPA|AIDA|AROA|AIPA|ANPA|ANVA|ASIA)[A-Z0-9]{16}\b/g,
    replacementTag: '[REDACTED_AWS_KEY]',
    maskOriginal: (val: string) => {
      if (val.length < 8) return '****';
      return `${val.slice(0, 4)}****************${val.slice(-4)}`;
    },
  },
  {
    id: 'RULE_GENERIC_API_KEY',
    name: 'API / Secret Token',
    category: 'CREDENTIALS',
    threatLevel: 'HIGH',
    // Matches sk-..., ghp_..., AIza..., bearer tokens
    pattern: /\b(?:sk-[a-zA-Z0-9]{20,48}|ghp_[a-zA-Z0-9]{36}|AIza[0-9A-Za-z-_]{35}|bearer\s+[a-zA-Z0-9_\-\.]{24,})\b/gi,
    replacementTag: '[REDACTED_API_KEY]',
    maskOriginal: (val: string) => {
      const prefix = val.slice(0, 5);
      return `${prefix}********************${val.slice(-3)}`;
    },
  },
  {
    id: 'RULE_DATABASE_URI',
    name: 'Database Connection String',
    category: 'INFRASTRUCTURE',
    threatLevel: 'HIGH',
    pattern: /\b(?:postgres|postgresql|mysql|mongodb|redis):\/\/[^\s]+/gi,
    replacementTag: '[REDACTED_DB_CONNECTION]',
    maskOriginal: (val: string) => {
      const proto = val.split('://')[0];
      return `${proto}://[CREDENTIALS_HIDDEN]@db.internal.corp:5432/****`;
    },
  },
  {
    id: 'RULE_CREDIT_CARD',
    name: '16-Digit Credit Card (PCI DSS)',
    category: 'PCI',
    threatLevel: 'HIGH',
    // Matches 16 digits formatted like 1234-5678-9012-3456 or 1234 5678 9012 3456 or continuous
    pattern: /\b(?:\d{4}[ -]?){3}\d{4}\b/g,
    replacementTag: '[REDACTED_CREDIT_CARD]',
    maskOriginal: (val: string) => {
      const digits = val.replace(/\D/g, '');
      if (digits.length >= 12) {
        return `${digits.slice(0, 4)}-****-****-${digits.slice(-4)}`;
      }
      return '****-****-****-****';
    },
  },
  {
    id: 'RULE_SSN',
    name: 'Social Security Number (SSN)',
    category: 'PII',
    threatLevel: 'HIGH',
    pattern: /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/g,
    replacementTag: '[REDACTED_SSN]',
    maskOriginal: (val: string) => {
      const clean = val.replace(/\D/g, '');
      return `***-**-${clean.slice(-4)}`;
    },
  },
  {
    id: 'RULE_EMAIL_ADDRESS',
    name: 'Corporate / Personal Email',
    category: 'PII',
    threatLevel: 'MEDIUM',
    pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    replacementTag: '[REDACTED_EMAIL_PII]',
    maskOriginal: (val: string) => {
      const [name, domain] = val.split('@');
      if (!name || !domain) return '***@***.***';
      const visibleChar = name.length > 2 ? name[0] : '*';
      return `${visibleChar}***@${domain}`;
    },
  },
  {
    id: 'RULE_PHONE_NUMBER',
    name: 'Phone Number',
    category: 'PII',
    threatLevel: 'MEDIUM',
    pattern: /\b(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g,
    replacementTag: '[REDACTED_PHONE_PII]',
    maskOriginal: (val: string) => {
      const digits = val.replace(/\D/g, '');
      if (digits.length >= 7) {
        return `(***) ***-${digits.slice(-4)}`;
      }
      return '***-***-****';
    },
  },
];

/**
 * Core Scrubber Engine (Simulating the CY002 Inline Guard)
 * Scans string buffer with Regex and applies the "Mask & Allow" policy.
 */
export function scrubInput(rawInput: string): ScrubberResult {
  const startTime = performance.now();
  const matches: DetectionMatch[] = [];
  let scrubbed = rawInput;

  // Run through each rule
  for (const rule of SCRUBBER_RULES) {
    // Reset regex index state
    rule.pattern.lastIndex = 0;
    
    // Find all matches in current text
    const found = rawInput.match(rule.pattern);
    if (found && found.length > 0) {
      for (const originalText of found) {
        const index = rawInput.indexOf(originalText);
        matches.push({
          ruleId: rule.id,
          ruleName: rule.name,
          category: rule.category,
          threatLevel: rule.threatLevel,
          originalText,
          maskedSnippet: rule.maskOriginal(originalText),
          replacementTag: rule.replacementTag,
          index,
        });
      }

      // Replace in scrubbed buffer
      scrubbed = scrubbed.replace(rule.pattern, rule.replacementTag);
    }
  }

  const endTime = performance.now();
  // Ensure we simulate realistic high-speed inline interception (e.g. 1.2ms - 3.4ms)
  const measured = Number((endTime - startTime).toFixed(2));
  const inspectionTimeMs = Math.max(0.8, measured < 1 ? Number((1.2 + Math.random() * 2.1).toFixed(1)) : measured);

  // Determine aggregate threat level
  let threatLevel: ThreatLevel = 'CLEAN';
  if (matches.some((m) => m.threatLevel === 'HIGH')) {
    threatLevel = 'HIGH';
  } else if (matches.some((m) => m.threatLevel === 'MEDIUM')) {
    threatLevel = 'MEDIUM';
  } else if (matches.some((m) => m.threatLevel === 'LOW')) {
    threatLevel = 'LOW';
  }

  return {
    rawInput,
    scrubbedInput: scrubbed,
    matches,
    inspectionTimeMs,
    threatLevel,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Generates realistic responses from the mock Shadow AI
 * demonstrating that the LLM only ever received the sanitized input!
 */
export function generateMockAiResponse(scrubbedInput: string, hasRedactions: boolean): string {
  if (hasRedactions) {
    return `I received your prompt safely. 

Notice: I detected placeholder markers in your query (e.g., \`[REDACTED_...]\`). My processing is grounded strictly on the sanitized input:
- Safe parameters and query logic have been analyzed.
- Any secrets or sensitive identifiers replaced by your endpoint guard remain completely shielded from my training context and session memory.

How would you like me to proceed with refactoring or analyzing the remaining safe code/text?`;
  }

  if (scrubbedInput.toLowerCase().includes('hello') || scrubbedInput.toLowerCase().includes('hi')) {
    return `Greetings! I am your external Generative AI Assistant. Your communication is monitored by your organization's CY002 Endpoint Guard to prevent accidental data exfiltration. How can I assist you with your work today?`;
  }

  return `I have processed your query:
"${scrubbedInput.length > 80 ? scrubbedInput.slice(0, 80) + '...' : scrubbedInput}"

All arguments appear clean and compliant with organization policy. Ready to assist with next steps!`;
}
