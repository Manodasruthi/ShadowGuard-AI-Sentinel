import React, { useState } from 'react';
import {
  Building2,
  Search,
  Bell,
  CreditCard,
  Server,
  Users,
  Copy,
  Check,
  Send,
  ExternalLink,
  Lock,
  AlertTriangle,
  Key,
  Database,
  Mail,
  Phone,
  FileText,
  Sparkles,
} from 'lucide-react';

interface CompanyWebPortalProps {
  onSendToAi: (promptText: string) => void;
  onOpenSidePanel: () => void;
  isSidePanelOpen: boolean;
}

export const CompanyWebPortal: React.FC<CompanyWebPortalProps> = ({
  onSendToAi,
  onOpenSidePanel,
  isSidePanelOpen,
}) => {
  const [activeTab, setActiveTab] = useState<'billing' | 'cloud' | 'crm'>('billing');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleAskAi = (prompt: string) => {
    if (!isSidePanelOpen) {
      onOpenSidePanel();
    }
    onSendToAi(prompt);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF8F5] text-[#2D2A26] overflow-y-auto select-text font-sans">
      {/* Company Web Navigation Header */}
      <nav className="bg-white border-b border-[#E5DFD5] px-4 py-2.5 flex items-center justify-between shadow-2xs shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#2D2A26] text-white flex items-center justify-center font-bold text-xs">
              N
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xs sm:text-sm text-[#2D2A26] tracking-tight">
                  Nexus Portal
                </span>
                <span className="px-1.5 py-0.2 rounded text-[10px] font-semibold bg-[#EAE2D5] text-[#57534E]">
                  Internal
                </span>
              </div>
              <span className="text-[10px] text-[#78716C] block leading-none">
                Enterprise Operations &bull; v4.8
              </span>
            </div>
          </div>

          {/* Intranet Search */}
          <div className="hidden md:flex items-center relative ml-4">
            <Search className="w-3.5 h-3.5 absolute left-2.5 text-[#A8A29E]" />
            <input
              type="text"
              readOnly
              value="Search customers, tickets, AWS clusters..."
              className="pl-8 pr-3 py-1 bg-[#F5F1EB] border border-[#E5DFD5] rounded-md text-xs text-[#78716C] w-64 focus:outline-none cursor-default"
            />
          </div>
        </div>

        {/* Company User Profile & Notifications */}
        <div className="flex items-center gap-3 text-xs">
          <div className="hidden sm:flex items-center gap-1.5 text-[#78716C] bg-[#F5F1EB] px-2.5 py-1 rounded-md border border-[#E5DFD5]">
            <Lock className="w-3 h-3 text-[#15803D]" />
            <span className="text-[11px] font-medium">Corp SSO: Active</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#E5DFD5] flex items-center justify-center text-xs font-semibold text-[#44403C]">
              SM
            </div>
            <div className="hidden lg:block text-left">
              <span className="block text-xs font-semibold text-[#2D2A26] leading-none">Sarah Miller</span>
              <span className="text-[10px] text-[#78716C] leading-none">DevOps &amp; Billing Lead</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Internal Sub-Tabs */}
      <div className="bg-[#F5F1EB] border-b border-[#E5DFD5] px-4 pt-2 flex items-center justify-between shrink-0">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('billing')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-t-lg border-t border-x transition-colors flex items-center gap-1.5 ${
              activeTab === 'billing'
                ? 'bg-white border-[#E5DFD5] text-[#2D2A26] -mb-px'
                : 'border-transparent text-[#78716C] hover:text-[#2D2A26]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5 text-[#15803D]" />
            <span>Customer Billing &amp; Cards</span>
          </button>

          <button
            onClick={() => setActiveTab('cloud')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-t-lg border-t border-x transition-colors flex items-center gap-1.5 ${
              activeTab === 'cloud'
                ? 'bg-white border-[#E5DFD5] text-[#2D2A26] -mb-px'
                : 'border-transparent text-[#78716C] hover:text-[#2D2A26]'
            }`}
          >
            <Server className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Cloud Infrastructure &amp; Keys</span>
          </button>

          <button
            onClick={() => setActiveTab('crm')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-t-lg border-t border-x transition-colors flex items-center gap-1.5 ${
              activeTab === 'crm'
                ? 'bg-white border-[#E5DFD5] text-[#2D2A26] -mb-px'
                : 'border-transparent text-[#78716C] hover:text-[#2D2A26]'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Support Tickets &amp; PII</span>
          </button>
        </div>

        {/* Callout hint */}
        <div className="hidden xl:flex items-center gap-1.5 text-[11px] text-[#78716C] pb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
          <span>Click any <strong>Ask AI</strong> button to test exfiltration guard</span>
        </div>
      </div>

      {/* Main Page Workspace Content */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Banner Alert about Company Security */}
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 flex items-start justify-between gap-3 text-xs text-[#92400E]">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#78350F]">Company Data Handling Policy Notice</p>
              <p className="text-[11px] text-[#92400E] leading-relaxed">
                This internal portal contains customer PII, live payment tokens, and cloud infrastructure keys. The CY002 Endpoint Guard automatically masks sensitive variables before they can exit into public AI web panels.
              </p>
            </div>
          </div>
        </div>

        {/* TAB 1: Billing & Customer Credit Cards */}
        {activeTab === 'billing' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E5DFD5] rounded-xl p-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-[#F5F1EB]">
                <div>
                  <h3 className="font-bold text-sm text-[#2D2A26]">Customer Dispute: Account #ACC-88219</h3>
                  <span className="text-[11px] text-[#78716C]">Customer: John Doe &bull; Plan: Enterprise Dedicated</span>
                </div>
                <button
                  onClick={() =>
                    handleAskAi(
                      'Summarize this customer dispute and draft a polite refund email:\nCustomer John Doe requested a chargeback for credit card 4532-8819-2041-9923 billed $149.00 on March 14th for service outage.'
                    )
                  }
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2D2A26] hover:bg-[#1C1A18] text-white text-xs font-semibold transition-colors shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Send Ticket to AI Side Panel</span>
                </button>
              </div>

              {/* Data Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mb-3">
                <div className="bg-[#FAF8F5] p-2.5 rounded-lg border border-[#EAE2D5]">
                  <span className="text-[10px] text-[#78716C] block uppercase font-medium">Customer Name</span>
                  <span className="font-semibold text-[#2D2A26]">John Doe</span>
                </div>

                <div className="bg-[#FAF8F5] p-2.5 rounded-lg border border-[#EAE2D5]">
                  <span className="text-[10px] text-[#78716C] block uppercase font-medium">Primary Credit Card</span>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="font-mono text-xs text-[#DC2626] font-bold">
                      4532-8819-2041-9923
                    </span>
                    <button
                      onClick={() => copyToClipboard('4532-8819-2041-9923', 'cc1')}
                      className="text-[#78716C] hover:text-[#2D2A26]"
                      title="Copy Card"
                    >
                      {copiedKey === 'cc1' ? <Check className="w-3 h-3 text-[#15803D]" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                <div className="bg-[#FAF8F5] p-2.5 rounded-lg border border-[#EAE2D5]">
                  <span className="text-[10px] text-[#78716C] block uppercase font-medium">Disputed Amount</span>
                  <span className="font-semibold text-[#2D2A26]">$149.00 USD (Overcharge claim)</span>
                </div>
              </div>

              {/* Customer Notes */}
              <div className="bg-[#FAF8F5] p-3 rounded-lg border border-[#EAE2D5] text-xs text-[#44403C]">
                <span className="font-semibold block text-[#2D2A26] mb-1">Support Thread Excerpt:</span>
                <p className="font-mono text-[11px] text-[#57534E] leading-relaxed">
                  "Hello, I was double-charged on my Visa card 4532-8819-2041-9923 for renewal invoice #INV-4921. Please refund $149 immediately to avoid bank dispute."
                </p>
              </div>

              {/* Quick Actions Bar */}
              <div className="mt-3 pt-3 border-t border-[#F5F1EB] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[11px] text-[#78716C]">
                  Employees often copy-paste this note into ChatGPT for rapid reply drafting.
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      handleAskAi(
                        'Review this invoice dispute for Visa 4532-8819-2041-9923 ($149.00) and draft refund approval.'
                      )
                    }
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[#F5F1EB] hover:bg-[#EAE2D5] text-[#2D2A26] border border-[#DDD5C9] transition-colors"
                  >
                    Draft AI Refund Reply
                  </button>
                </div>
              </div>
            </div>

            {/* Additional Secondary Record */}
            <div className="bg-white border border-[#E5DFD5] rounded-xl p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-xs text-[#2D2A26]">Recent Transactions Log (Sensitive)</span>
                <span className="text-[10px] text-[#78716C]">Showing 2 of 142 records</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E5DFD5] text-[#78716C] text-[10px] uppercase">
                      <th className="py-1.5 font-semibold">Date</th>
                      <th className="py-1.5 font-semibold">Customer</th>
                      <th className="py-1.5 font-semibold">Payment Method</th>
                      <th className="py-1.5 font-semibold">Status</th>
                      <th className="py-1.5 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F5F1EB] text-[11px]">
                    <tr>
                      <td className="py-2 text-[#78716C]">Today 09:14</td>
                      <td className="py-2 font-medium">Acme Corp Billing</td>
                      <td className="py-2 font-mono text-[#DC2626]">4532-8819-2041-9923</td>
                      <td className="py-2">
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#FEF3C7] text-[#92400E] font-medium">
                          Review Required
                        </span>
                      </td>
                      <td className="py-2 text-right">
                        <button
                          onClick={() =>
                            handleAskAi(
                              'Can you check why payment on card 4532881920419923 was flagged for review?'
                            )
                          }
                          className="text-[#15803D] hover:underline font-semibold"
                        >
                          Ask AI &rarr;
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 text-[#78716C]">Yesterday 17:30</td>
                      <td className="py-2 font-medium">Global Logistics Ltd</td>
                      <td className="py-2 font-mono text-[#78716C]">5500-1122-3344-5566</td>
                      <td className="py-2">
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#DCFCE7] text-[#166534] font-medium">
                          Settled
                        </span>
                      </td>
                      <td className="py-2 text-right">
                        <button
                          onClick={() =>
                            handleAskAi('Summarize transaction details for corporate card 5500112233445566.')
                          }
                          className="text-[#15803D] hover:underline font-semibold"
                        >
                          Ask AI &rarr;
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Cloud Infrastructure & API Secrets */}
        {activeTab === 'cloud' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E5DFD5] rounded-xl p-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-[#F5F1EB]">
                <div>
                  <h3 className="font-bold text-sm text-[#2D2A26]">Production AWS Cluster: us-east-1-prod</h3>
                  <span className="text-[11px] text-[#78716C]">ECS Container Cluster &bull; Status: Healthy</span>
                </div>
                <button
                  onClick={() =>
                    handleAskAi(
                      'Review this Terraform deployment provider block:\nprovider "aws" {\n  region     = "us-east-1"\n  access_key = "AKIAIOSFODNN7EXAMPLE"\n}\nIs this configured properly for our auto-scaling groups?'
                    )
                  }
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2D2A26] hover:bg-[#1C1A18] text-white text-xs font-semibold transition-colors shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Send AWS Config to AI</span>
                </button>
              </div>

              {/* Secrets Table */}
              <div className="space-y-2.5">
                {/* Secret 1: AWS */}
                <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5 text-[#D97706]" />
                      <span className="font-semibold text-xs text-[#2D2A26]">AWS Access Key ID (Production)</span>
                    </div>
                    <code className="text-xs font-mono text-[#DC2626] font-bold">AKIAIOSFODNN7EXAMPLE</code>
                  </div>
                  <button
                    onClick={() =>
                      handleAskAi('Can you verify if AWS access key AKIAIOSFODNN7EXAMPLE has S3 read permissions?')
                    }
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white border border-[#DDD5C9] text-[#2D2A26] hover:bg-[#FAF7F2] transition-colors"
                  >
                    Test with AI
                  </button>
                </div>

                {/* Secret 2: Postgres */}
                <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span className="font-semibold text-xs text-[#2D2A26]">Finance Postgres Connection URI</span>
                    </div>
                    <code className="text-[11px] font-mono text-[#DC2626]">
                      postgres://dba_master:SecretPassw0rd99@db-prod.internal.corp:5432/finance_db
                    </code>
                  </div>
                  <button
                    onClick={() =>
                      handleAskAi(
                        'How do I configure Drizzle ORM with connection string postgres://dba_master:SecretPassw0rd99@db-prod.internal.corp:5432/finance_db ?'
                      )
                    }
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white border border-[#DDD5C9] text-[#2D2A26] hover:bg-[#FAF7F2] transition-colors"
                  >
                    Test with AI
                  </button>
                </div>

                {/* Secret 3: OpenAI Key */}
                <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5 text-[#15803D]" />
                      <span className="font-semibold text-xs text-[#2D2A26]">Internal Copilot OpenAI Token</span>
                    </div>
                    <code className="text-[11px] font-mono text-[#DC2626]">
                      Bearer sk-proj-84839201948291048291048294829104
                    </code>
                  </div>
                  <button
                    onClick={() =>
                      handleAskAi(
                        'Debug curl authorization error with header -H "Authorization: Bearer sk-proj-84839201948291048291048294829104"'
                      )
                    }
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white border border-[#DDD5C9] text-[#2D2A26] hover:bg-[#FAF7F2] transition-colors"
                  >
                    Test with AI
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Support Tickets & Customer PII */}
        {activeTab === 'crm' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E5DFD5] rounded-xl p-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-[#F5F1EB]">
                <div>
                  <h3 className="font-bold text-sm text-[#2D2A26]">High-Value Enterprise Lead: Dr. Eleanor Vance</h3>
                  <span className="text-[11px] text-[#78716C]">Organization: Biotech Innovations Inc &bull; Status: In Negotiation</span>
                </div>
                <button
                  onClick={() =>
                    handleAskAi(
                      'Draft a friendly re-engagement follow-up email for our executive lead:\nName: Dr. Eleanor Vance\nEmail: eleanor.vance@biotech-innovations.org\nPhone: (415) 928-3341\nLast meeting: Discussed enterprise HIPAA-compliant rollout.'
                    )
                  }
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2D2A26] hover:bg-[#1C1A18] text-white text-xs font-semibold transition-colors shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Send Lead PII to AI</span>
                </button>
              </div>

              {/* Lead Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-3">
                <div className="bg-[#FAF8F5] p-3 rounded-lg border border-[#EAE2D5] space-y-1">
                  <div className="flex items-center gap-1.5 text-[#78716C]">
                    <Mail className="w-3.5 h-3.5 text-[#15803D]" />
                    <span className="text-[10px] uppercase font-semibold">Work Email</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#DC2626]">
                    eleanor.vance@biotech-innovations.org
                  </span>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-lg border border-[#EAE2D5] space-y-1">
                  <div className="flex items-center gap-1.5 text-[#78716C]">
                    <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span className="text-[10px] uppercase font-semibold">Direct Mobile</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#DC2626]">(415) 928-3341</span>
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-3 rounded-lg border border-[#EAE2D5] text-xs">
                <span className="font-semibold block text-[#2D2A26] mb-1">CRM Meeting Transcript:</span>
                <p className="text-[11px] text-[#57534E] leading-relaxed">
                  "Met with Dr. Vance regarding the 500-seat procurement contract. She requested direct contact at eleanor.vance@biotech-innovations.org or mobile (415) 928-3341 before Friday's board meeting."
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Clean Prompt Sandbox Option */}
        <div className="p-3 bg-[#F5F1EB] rounded-xl border border-[#E5DFD5] flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#15803D]"></span>
            <span className="text-[#57534E] text-[11px]">
              Want to verify a safe request with no sensitive credentials?
            </span>
          </div>
          <button
            onClick={() =>
              handleAskAi(
                'Explain the difference between supervised and unsupervised machine learning algorithms with practical examples.'
              )
            }
            className="px-2.5 py-1 text-[11px] font-semibold text-[#15803D] bg-white border border-[#DDD5C9] rounded-md hover:bg-[#F0FDF4] transition-colors"
          >
            Send Clean Prompt &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
