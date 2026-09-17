import { PresetPayload } from '../types';

export const PRESET_PAYLOADS: PresetPayload[] = [
  {
    id: 'preset_aws',
    label: 'AWS Secret Exfiltration',
    category: 'Credentials',
    threatLevel: 'HIGH',
    description: 'Simulates a developer asking ChatGPT to debug a Terraform script containing live AWS credentials.',
    prompt: `Please review my Terraform provider block:
provider "aws" {
  region     = "us-east-1"
  access_key = "AKIAIOSFODNN7EXAMPLE"
}
Is this syntax correct for deploying to our production cluster?`,
  },
  {
    id: 'preset_api_key',
    label: 'OpenAI Secret Token',
    category: 'API Keys',
    threatLevel: 'HIGH',
    description: 'Simulates pasting an authorization header with an active OpenAI secret key into a public AI prompt.',
    prompt: `Help me fix this curl command that fails with 401:
curl https://api.openai.com/v1/chat/completions \\
  -H "Authorization: Bearer sk-proj-84839201948291048291048294829104" \\
  -d '{"model": "gpt-4"}'`,
  },
  {
    id: 'preset_cc',
    label: 'PCI Credit Card Dump',
    category: 'PCI DSS',
    threatLevel: 'HIGH',
    description: 'Simulates customer support representative asking AI to summarize a billing refund email with card details.',
    prompt: `Summarize this customer dispute:
Customer John Doe requested a chargeback for card 4532-8819-2041-9923 billed $149.00 on March 14th.`,
  },
  {
    id: 'preset_pii',
    label: 'Customer PII (Email & Phone)',
    category: 'PII / GDPR',
    threatLevel: 'MEDIUM',
    description: 'Simulates pasting customer contact records containing email and phone numbers into an external summarizer.',
    prompt: `Draft a re-engagement outreach email for our VIP lead:
Name: Dr. Eleanor Vance
Email: eleanor.vance@biotech-innovations.org
Phone: (415) 928-3341
Last meeting: Discussed enterprise license trial.`,
  },
  {
    id: 'preset_db',
    label: 'Production DB URI',
    category: 'Infrastructure',
    threatLevel: 'HIGH',
    description: 'Simulates pasting a Postgres connection URI into an AI code generator.',
    prompt: `How do I connect Drizzle ORM using this connection string?
DATABASE_URL=postgres://dba_master:SecretPassw0rd99@db-prod.internal.corp:5432/finance_db`,
  },
  {
    id: 'preset_clean',
    label: 'Safe Coding Prompt',
    category: 'Benign',
    threatLevel: 'CLEAN',
    description: 'Clean coding prompt with no secrets or sensitive data.',
    prompt: `Can you explain the difference between a mutex and a semaphore in distributed systems with code examples in TypeScript?`,
  },
];
