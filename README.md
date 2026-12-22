<div align="center">

```
 ╔══════════════════════════════════════════════════════════════════════════════╗
 ║   ██████╗██╗   ██╗ ██████╗  ██████╗ ██████╗     ██████╗ ██╗   ██╗ █████╗     ║
 ║  ██╔════╝╚██╗ ██╔╝██╔═████╗██╔═████╗╚════██╗   ██╔════╝ ██║   ██║██╔══██╗    ║
 ║  ██║      ╚████╔╝ ██║██╔██║██║██╔██║ █████╔╝   ██║  ███╗██║   ██║███████║    ║
 ║  ██║       ╚██╔╝  ████╔╝██║████╔╝██║██╔═══╝    ██║   ██║██║   ██║██╔══██║    ║
 ║  ╚██████╗   ██║   ╚██████╔╝╚██████╔╝███████╗   ╚██████╔╝╚██████╔╝██║  ██║    ║
 ║   ╚═════╝   ╚═╝    ╚═════╝  ╚═════╝ ╚══════╝    ╚═════╝  ╚═════╝ ╚═╝  ╚═╝    ║
 ║                  SHADOW  AI  EXFILTRATION  GUARD  ·  CY002                   ║
 ╚══════════════════════════════════════════════════════════════════════════════╝
```

### **Inline Prompt Redaction & Live SOC Telemetry Workbench**
*Mask secrets before they leave the browser. Inspect every interception in real time.*

<p>
  <img src="https://img.shields.io/badge/Policy-CY002%20Mask%20%26%20Allow-DC2626?style=for-the-badge&logo=shield&logoColor=white" alt="Policy CY002" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4" />
</p>

**[Live Demo Blueprint](#-architecture--interception-pipeline)** · **[Detection Matrix](#-cy002-detection--redaction-matrix)** · **[Quickstart](#-local-setup)** · **[Project Map](#-repository-blueprint)**

---

</div>

> **Core Thesis:** Blocking GenAI kills velocity; allowing raw prompts leaks crown jewels.  
> **CY002 Shadow AI Exfiltration Guard** demonstrates a **Mask & Allow** endpoint architecture—intercepting employee prompts inside the browser, neutralizing credentials/PCI/PII in milliseconds, forwarding only sanitized text to external AI, and streaming full forensic telemetry straight to a Security Operations Console (SOC).

---

## ◈ Why This Exists

| Without Inline Guard (`Allow All`) | With Rigid Blocking (`Deny All`) | With **CY002 Mask & Allow** |
| :--- | :--- | :--- |
| Live AWS keys, OpenAI tokens, and card numbers enter third-party LLM logs | Employees bypass controls on personal phones & unmanaged browsers | Prompts stay productive—sensitive values become `[REDACTED_*]` inline |
| Zero visibility for security teams until a breach audit | High friction between AppSec and engineering/support teams | Full **raw vs. scrubbed** forensic diff streamed to the SOC console |

---

## ◈ View Modes & Interactive Experience

Switch seamlessly between three dedicated layouts from the top header bar:

| Mode | Purpose | Highlight |
| :--- | :--- | :--- |
| **Employee Browser** | Full-screen Chrome workstation running the internal **Nexus** corporate portal with the docked **AI Side Panel**. | Spacious view of customer disputes, cloud credentials, and PII records, plus live CY002 interception banners linking directly to the SOC incident. |
| **SOC Monitor** | Full-width **Centralized Security Operations Console**. | Live telemetry metrics, severity filtering, searchable event stream, and click-to-open **Forensic Payload Inspector** diff modal. |
| **Split View** | Side-by-side live demo mode. | Watch raw employee prompts transform into sanitized egress and fire SOC alerts simultaneously, with one-click **Maximize** controls on either pane. |

---

## ◈ Architecture & Interception Pipeline

```text
  ┌─────────────────────────────┐
  │  Employee Workstation       │
  │  (Chrome + Nexus Portal     │
  │   + Docked AI Side Panel)   │
  └──────────────┬──────────────┘
                 │  1. Raw prompt entered (or preset payload injected)
                 ▼
  ┌─────────────────────────────┐      2. Sub-5ms regex scan & token swap
  │  CY002 Scrubber Engine      │─────────────────────────────────────────┐
  │  src/services/scrubberEngine│                                         │
  │  • AWS Keys   • API Tokens  │                                         │
  │  • DB URIs    • Credit Card │                                         │
  │  • SSN        • Email/Phone │                                         ▼
  └──────────────┬──────────────┘                           ┌──────────────────────────┐
                 │  3. Sanitized prompt ONLY                │  SOC Operations Console  │
                 ▼                                          │  • Real-time alert feed  │
  ┌─────────────────────────────┐                           │  • Masked snippet preview│
  │  External Shadow AI View    │                           │  • Raw ↔ Scrubbed diff   │
  │  Receives [REDACTED_*] tags │                           │  • Event ID & latency ms │
  │  Never sees original secret │                           └──────────────────────────┘
  └─────────────────────────────┘
```

### Example Interception Trace

<details>
<summary><b>Click to expand sample Raw → Scrubbed → SOC Telemetry transformation</b></summary>

<br />

**Raw Employee Prompt** *(never leaves the endpoint)*
```text
Please review my Terraform provider block:
provider "aws" {
  region     = "us-east-1"
  access_key = "AKIAIOSFODNN7EXAMPLE"
}
```

**Sanitized Egress Payload** *(forwarded to external AI)*
```text
Please review my Terraform provider block:
provider "aws" {
  region     = "us-east-1"
  access_key = "[REDACTED_AWS_KEY]"
}
```

**SOC Telemetry Record** *(logged to console)*
```json
{
  "threatLevel": "HIGH",
  "actionTaken": "REDACTED & ALLOWED",
  "detections": [
    {
      "ruleId": "RULE_AWS_ACCESS_KEY",
      "category": "CREDENTIALS",
      "maskedSnippet": "AKIA****************MPLE",
      "replacementTag": "[REDACTED_AWS_KEY]"
    }
  ]
}
```

</details>

---

## ◈ CY002 Detection & Redaction Matrix

All rules live in [`src/services/scrubberEngine.ts`](src/services/scrubberEngine.ts) and execute inline before egress:

| Rule ID | Data Type | Category | Severity | Replacement Token | SOC Masked Preview |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `RULE_AWS_ACCESS_KEY` | AWS Access Key ID (`AKIA`, `ASIA`, etc.) | `CREDENTIALS` | `HIGH` | `[REDACTED_AWS_KEY]` | `AKIA****************MPLE` |
| `RULE_GENERIC_API_KEY` | API / Secret Tokens (`sk-`, `ghp_`, `AIza`, `Bearer`) | `CREDENTIALS` | `HIGH` | `[REDACTED_API_KEY]` | `sk-pr********************104` |
| `RULE_DATABASE_URI` | Postgres, MySQL, MongoDB, Redis URIs | `INFRASTRUCTURE` | `HIGH` | `[REDACTED_DB_CONNECTION]` | `postgres://[CREDENTIALS_HIDDEN]@...` |
| `RULE_CREDIT_CARD` | 16-Digit Credit Card (PCI DSS) | `PCI` | `HIGH` | `[REDACTED_CREDIT_CARD]` | `4532-****-****-9923` |
| `RULE_SSN` | Social Security Number (SSN) | `PII` | `HIGH` | `[REDACTED_SSN]` | `***-**-XXXX` |
| `RULE_EMAIL_ADDRESS` | Corporate / Personal Email | `PII` | `MEDIUM` | `[REDACTED_EMAIL_PII]` | `e***@domain.org` |
| `RULE_PHONE_NUMBER` | Phone Number | `PII` | `MEDIUM` | `[REDACTED_PHONE_PII]` | `(***) ***-3341` |

### Built-In Scenario Presets
Test policy coverage instantly using the six preloaded payloads in [`src/services/presetData.ts`](src/services/presetData.ts):
- **AWS Secret Exfiltration** — Terraform block with example IAM key
- **OpenAI Secret Token** — `curl` request with a bearer secret
- **PCI Credit Card Dump** — customer chargeback dispute snippet
- **Customer PII (Email & Phone)** — VIP outreach contact card
- **Production DB URI** — Postgres connection string with credentials
- **Safe Coding Prompt** — benign control case (`CLEAN` verdict)

---

## ◈ Additional Capabilities

- **Forensic Payload Inspector Modal** — Click any SOC alert to inspect rule metadata, latency metrics, masked previews, and side-by-side raw vs. scrubbed diffs.
- **Pipeline Visualizer** — Visual feedback showing inline inspection latency and active protection stage.
- **Standalone HTML Export** — Generate a portable, self-contained single-file HTML demo artifact via [`src/services/standaloneHtmlGenerator.ts`](src/services/standaloneHtmlGenerator.ts) for offline executive briefings or security tabletop exercises.
- **Optional Audio Cues** — Lightweight interception feedback managed in [`src/services/soundFx.ts`](src/services/soundFx.ts).
- **In-App Walkthrough** — Toggleable guide banner explaining the interception lifecycle step by step.

---

## ◈ Local Setup

### Prerequisites
- **Node.js** `18+` (LTS recommended)
- **npm** (or **Bun**, since `bun.lock` is included)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd <your-repo-directory>
npm install
```

### 2. Configure Environment (Optional)

The interactive CY002 simulation runs completely client-side with synthetic data and **requires no API keys to boot**. If you plan to extend it with server-side integrations, copy the template:

```bash
cp .env.example .env
```

| Variable | Description | Required for Local Demo |
| :--- | :--- | :---: |
| `GEMINI_API_KEY` | Placeholder for optional server-side Gemini API calls | No |
| `APP_URL` | Hosted application base URL | No |

### 3. Run Development Server

```bash
npm run dev
```

Vite serves the application at **`http://localhost:3000`** (`--host=0.0.0.0`).

### 4. Verify & Build

```bash
# Type-check with TypeScript
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## ◈ Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run lint` | Run `tsc --noEmit` strict type check |
| `npm run build` | Bundle optimized production assets to `dist/` |
| `npm run preview` | Serve the `dist/` production build locally |
| `npm run clean` | Remove build artifacts (`dist`, `server.js`) |

---

## ◈ Repository Blueprint

```text
.
├── index.html                           # HTML entry point
├── metadata.json                        # App metadata & capabilities
├── package.json                         # Dependencies & npm scripts
├── tsconfig.json                        # TypeScript configuration
├── vite.config.ts                       # Vite + Tailwind v4 configuration
├── .env.example                         # Environment variable template
└── src/
    ├── main.tsx                         # React root bootstrap
    ├── index.css                        # Tailwind CSS v4 styles
    ├── types.ts                         # Threat, match, chat, & SOC event contracts
    ├── App.tsx                          # View switcher, state orchestration, & alert routing
    ├── components/
    │   ├── Header.tsx                   # Top bar with mode switcher & alert badge
    │   ├── ChromeBrowserWindow.tsx      # Simulated Chrome frame & extension controls
    │   ├── CompanyWebPortal.tsx         # Internal corporate portal ("Nexus")
    │   ├── EmployeeAiSidePanel.tsx      # Docked AI assistant & preset injector
    │   ├── EmployeeChatPanel.tsx        # Sanitized chat stream renderer
    │   ├── SocConsolePanel.tsx          # Centralized SOC telemetry & filters
    │   ├── PayloadInspectorModal.tsx    # Forensic raw vs. scrubbed diff modal
    │   ├── PipelineVisualizer.tsx       # Inline inspection status strip
    │   ├── HowItWorksGuide.tsx          # Collapsible walkthrough banner
    │   └── StandaloneExportModal.tsx    # Single-file HTML artifact exporter
    └── services/
        ├── scrubberEngine.ts            # CY002 regex rules & Mask-and-Allow engine
        ├── presetData.ts                # Synthetic red-team & benign prompt presets
        ├── soundFx.ts                   # Interception sound feedback helper
        └── standaloneHtmlGenerator.ts   # Self-contained HTML demo bundler
```

---

## ◈ Extending Rules

To add a new DLP policy rule, append an entry to `SCRUBBER_RULES` in [`src/services/scrubberEngine.ts`](src/services/scrubberEngine.ts):

```ts
{
  id: 'RULE_CUSTOM_TOKEN',
  name: 'Custom Internal Token',
  category: 'CREDENTIALS',
  threatLevel: 'HIGH',
  pattern: /\bcorp_[a-zA-Z0-9]{24}\b/g,
  replacementTag: '[REDACTED_CORP_TOKEN]',
  maskOriginal: (val) => `${val.slice(0, 5)}**************${val.slice(-4)}`,
}
```

New rules automatically surface in the scrubber pipeline, SOC console event feed, severity badges, and forensic payload diff inspector.

---

## ◈ Security Notice

> All credentials, credit card numbers, emails, phone numbers, and database connection strings preloaded in this repository are **synthetic, non-functional demonstration data** intended strictly for illustrating client-side DLP interception patterns. Never commit real production secrets to any repository or paste live credentials into public tools.

---

<div align="center">

<sub>Built with React 19 · TypeScript 5.8 · Vite 6 · Tailwind CSS v4 · Lucide Icons</sub>

</div>
