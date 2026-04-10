import { FileText, ArrowLeft } from 'lucide-react';

interface TermsPageProps {
  setCurrentPage: (p: string) => void;
}

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using NexusHost's services, you agree to be bound by these Terms of Service ("Terms") and all applicable laws and regulations. If you do not agree with any part of these Terms, you may not use our services.

These Terms apply to all users of the platform, including without limitation users who are browsers, customers, merchants, and contributors of content. We reserve the right to update these Terms at any time, and we will notify users of any material changes via email or platform notification.`,
  },
  {
    title: '2. Description of Services',
    content: `NexusHost provides cloud infrastructure services including but not limited to:

• Virtual private servers (VPS) and dedicated server hosting
• Managed cloud storage and database services
• Network services including load balancing, private networking, and DDoS protection
• Monitoring, alerting, and analytics tools
• API access and automation capabilities
• Technical support and account management

Services are provided on a subscription basis with different tiers offering different resource allocations and features.`,
  },
  {
    title: '3. Account Registration and Security',
    content: `To use our services, you must:

• Be at least 16 years of age (or 18 in certain jurisdictions)
• Provide accurate, complete, and current registration information
• Maintain the security of your password and accept responsibility for all activities under your account
• Promptly notify us of any unauthorized use of your account or security breach

You are responsible for maintaining the confidentiality of your account credentials. NexusHost will not be liable for any loss or damage arising from unauthorized use of your account.`,
  },
  {
    title: '4. Acceptable Use Policy',
    content: `You agree not to use NexusHost services to:

• Violate any applicable laws or regulations
• Transmit, distribute, or store materials that infringe on intellectual property rights
• Send unsolicited communications (spam) or conduct phishing attacks
• Host, distribute, or promote malware, viruses, or other harmful code
• Conduct DDoS attacks or other forms of cyberattacks against any target
• Mine cryptocurrency without explicit written permission from NexusHost
• Host illegal content including child sexual abuse material (CSAM)
• Engage in activities that unreasonably burden network infrastructure
• Attempt to gain unauthorized access to other systems or networks
• Resell or sublease NexusHost services without prior written consent

Violation of this policy may result in immediate account suspension or termination without refund.`,
  },
  {
    title: '5. Service Level Agreement (SLA)',
    content: `NexusHost commits to the following service availability targets:

**Free plan:** No SLA guarantee; best-effort service.
**Starter plan:** 99.9% monthly uptime (8.7 hours downtime/year).
**Pro plan:** 99.95% monthly uptime (4.4 hours downtime/year).
**Enterprise plan:** 99.99% monthly uptime (52 minutes downtime/year).

In the event of SLA breach, customers on paid plans will receive service credits per the following schedule:
• 99.0% – 99.5% uptime: 10% credit
• 95.0% – 99.0% uptime: 25% credit
• Below 95.0% uptime: 50% credit

Credits must be requested within 30 days of the incident and are applied to future billing cycles. Credits are the sole remedy for SLA breaches.`,
  },
  {
    title: '6. Payment and Billing',
    content: `**Subscription fees:** Paid plans are billed monthly in advance. All prices are in USD and exclusive of applicable taxes.

**Payment:** By providing payment information, you authorize NexusHost to charge the applicable fees. If payment fails, we will attempt to charge again after 3 days. Accounts unpaid after 14 days may be suspended.

**Refunds:** We offer a 14-day money-back guarantee for new paid subscriptions. After 14 days, fees are non-refundable except where required by law.

**Price changes:** We reserve the right to modify our pricing with 30 days' notice. Continued use after the effective date constitutes acceptance of new pricing.

**Taxes:** You are responsible for all applicable taxes. We may charge tax where required by law.`,
  },
  {
    title: '7. Data and Privacy',
    content: `Your use of our services is also governed by our Privacy Policy, which is incorporated into these Terms by reference. By using NexusHost, you consent to our collection and use of data as described in our Privacy Policy.

You retain ownership of all data you store on NexusHost servers. We do not access your data except as necessary to provide services, respond to support requests, comply with legal obligations, or enforce these Terms. We will not sell your data to third parties.`,
  },
  {
    title: '8. Intellectual Property',
    content: `The NexusHost platform, software, documentation, and all associated intellectual property are owned by NexusHost Inc. and are protected by copyright, trademark, and other intellectual property laws.

We grant you a limited, non-exclusive, non-transferable license to use our services in accordance with these Terms. You may not copy, modify, distribute, sell, or lease any part of our services or software.

You retain all rights to content and software you deploy on our infrastructure. By using our services, you grant us a limited license to use your data solely to provide and improve our services.`,
  },
  {
    title: '9. Limitation of Liability',
    content: `TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, NEXUSHOST SHALL NOT BE LIABLE FOR:

• Any indirect, incidental, special, consequential, or punitive damages
• Loss of profits, revenue, data, business, or goodwill
• Damages resulting from unauthorized access to or alteration of your transmissions or data
• Any matter beyond our reasonable control

IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED THE AMOUNT YOU PAID TO NEXUSHOST IN THE THREE MONTHS PRECEDING THE CLAIM.

Some jurisdictions do not allow the exclusion of certain warranties or limitations of liability, so the above limitations may not apply to you.`,
  },
  {
    title: '10. Disclaimer of Warranties',
    content: `OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR COURSE OF PERFORMANCE.

We do not warrant that: (a) the services will function uninterrupted, secure, or available at any particular time or location; (b) any errors or defects will be corrected; (c) the services are free of viruses or other harmful components; or (d) the results of using the services will meet your requirements.`,
  },
  {
    title: '11. Termination',
    content: `We may suspend or terminate your account at any time for violations of these Terms, with or without notice. Upon termination:

• Your right to access the services immediately ceases
• Server data will be retained for 7 days after termination, after which it will be permanently deleted
• You remain liable for all outstanding fees and obligations

You may terminate your account at any time by contacting support@nexushost.io. Termination does not relieve you of any payment obligations incurred prior to termination.`,
  },
  {
    title: '12. Governing Law and Dispute Resolution',
    content: `These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to conflict of law principles.

Any disputes arising under these Terms shall first be subject to good-faith negotiation. If not resolved within 30 days, disputes shall be resolved through binding arbitration in San Francisco, California, under the rules of the American Arbitration Association.

You waive any right to participate in class action lawsuits or class-wide arbitration. Notwithstanding the foregoing, either party may seek injunctive relief in a court of competent jurisdiction.`,
  },
  {
    title: '13. Contact Information',
    content: `For questions about these Terms, please contact:

**NexusHost Inc.**
Legal Department
Email: legal@nexushost.io
Address: 350 Bush Street, Suite 400, San Francisco, CA 94104, USA
Phone: +1 (415) 555-0100

For customer support: support@nexushost.io
For billing inquiries: billing@nexushost.io`,
  },
];

export default function TermsPage({ setCurrentPage }: TermsPageProps) {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-32">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[100px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to home
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center">
            <FileText className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold gradient-text">Terms of Service</h1>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs text-white/30">Effective date: January 1, 2025</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-xs text-white/30">Version 3.1</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-xs px-2.5 py-0.5 bg-blue-500/15 border border-blue-500/20 text-blue-400 rounded-full font-medium">Binding agreement</span>
        </div>

        <div className="glass rounded-3xl border border-white/10 p-8 mb-8">
          <p className="text-white/60 leading-relaxed text-sm">
            Please read these Terms of Service ("Terms", "Agreement") carefully before using the NexusHost platform operated by NexusHost Inc. ("Company", "us", "we", or "our"). By accessing or using our service, you acknowledge that you have read, understood, and agree to be bound by these Terms.
          </p>
        </div>

        {/* Table of Contents */}
        <div className="glass rounded-2xl border border-white/10 p-6 mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Table of Contents</p>
          <div className="grid grid-cols-2 gap-2">
            {sections.map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-white/40 hover:text-white/70 cursor-pointer transition-colors">
                <span className="text-indigo-500/60">{i + 1}.</span>
                <span>{s.title.replace(/^\d+\.\s/, '')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {sections.map((section, i) => (
            <div key={i} className="border-b border-white/8 pb-8 last:border-0">
              <h2 className="text-lg font-semibold text-white mb-4">{section.title}</h2>
              <div className="text-sm text-white/50 leading-relaxed space-y-3">
                {section.content.split('\n\n').map((para, j) => (
                  <p key={j} className="whitespace-pre-line">
                    {para.split('**').map((part, k) =>
                      k % 2 === 1 ? <strong key={k} className="text-white/80 font-medium">{part}</strong> : part
                    )}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
