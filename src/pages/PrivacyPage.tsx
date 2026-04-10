import { Shield, ArrowLeft } from 'lucide-react';

interface PrivacyPageProps {
  setCurrentPage: (p: string) => void;
}

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us, such as when you create an account, subscribe to a plan, or contact us for support.

**Account information:** Name, email address, password, company name, and payment information.
**Server data:** Information about the servers you deploy, including names, configurations, regions, and usage metrics.
**Usage data:** Log data, IP addresses, browser type, pages visited, and time spent on our platform.
**Communications:** Records of your support requests, feedback, and correspondence with us.
**Billing data:** Invoices, payment methods (stored by our PCI-compliant processor), and transaction history.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to:

• Provide, maintain, and improve our hosting services
• Process transactions and send related information, including purchase confirmations and invoices
• Send technical notices, updates, security alerts, and support messages
• Respond to your comments, questions, and customer service requests
• Monitor and analyze usage trends, and personalize your experience
• Detect, investigate, and prevent fraudulent transactions and other illegal activities
• Comply with legal obligations and enforce our terms of service`,
  },
  {
    title: '3. Data Sharing and Disclosure',
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:

**Service providers:** We work with third-party companies who assist us in providing our services (e.g., payment processors, cloud infrastructure providers). These partners are bound by strict confidentiality agreements.
**Legal requirements:** We may disclose your information when required by law, court order, or governmental authority.
**Business transfers:** In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.
**With your consent:** We may share your information for any other purpose with your explicit consent.`,
  },
  {
    title: '4. Data Security',
    content: `We implement industry-standard security measures to protect your personal information:

• All data in transit is encrypted using TLS 1.3 or higher
• Data at rest is encrypted using AES-256 encryption
• We maintain SOC 2 Type II compliance and undergo annual security audits
• Access to personal data is strictly limited to authorized personnel who need it to perform their job functions
• We maintain comprehensive incident response procedures and will notify you of any data breaches within 72 hours as required by GDPR`,
  },
  {
    title: '5. Data Retention',
    content: `We retain your personal information for as long as your account is active or as needed to provide you services. If you wish to cancel your account or request that we delete your personal information, please contact us at privacy@nexushost.io.

We will retain and use your information as necessary to comply with our legal obligations, resolve disputes, and enforce our agreements. Server logs are retained for 90 days. Billing records are retained for 7 years as required by financial regulations.`,
  },
  {
    title: '6. Your Rights (GDPR / CCPA)',
    content: `Depending on your location, you may have the following rights regarding your personal data:

• **Right to access:** Request a copy of the personal data we hold about you
• **Right to rectification:** Correct inaccurate or incomplete information
• **Right to erasure:** Request deletion of your personal data ("right to be forgotten")
• **Right to portability:** Receive your data in a structured, machine-readable format
• **Right to restriction:** Request that we restrict the processing of your data
• **Right to object:** Object to the processing of your data for certain purposes
• **Right to withdraw consent:** Where processing is based on consent, withdraw it at any time

To exercise any of these rights, contact us at privacy@nexushost.io. We will respond within 30 days.`,
  },
  {
    title: '7. Cookies and Tracking',
    content: `We use cookies and similar tracking technologies to track activity on our platform and hold certain information.

**Essential cookies:** Required for the platform to function correctly (authentication, session management).
**Analytics cookies:** Help us understand how users interact with our platform (we use privacy-focused analytics).
**Preference cookies:** Remember your settings and preferences.

You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our platform.`,
  },
  {
    title: '8. International Data Transfers',
    content: `NexusHost operates globally and may transfer your data to countries outside your own. When we transfer data outside the European Economic Area (EEA), we ensure appropriate safeguards are in place, including Standard Contractual Clauses (SCCs) approved by the European Commission.

Our servers and infrastructure are located in multiple regions. By using our services, you consent to the transfer of your information to these locations.`,
  },
  {
    title: '9. Children\'s Privacy',
    content: `Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children. If we become aware that a child under 16 has provided us with personal information, we will take steps to delete such information. If you believe we have collected information from a child, please contact us immediately at privacy@nexushost.io.`,
  },
  {
    title: '10. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page and sending an email to the address associated with your account. Your continued use of our services after any changes constitutes your acceptance of the updated policy.`,
  },
  {
    title: '11. Contact Us',
    content: `If you have any questions about this Privacy Policy or our data practices, please contact us:

**NexusHost Inc.**
Data Protection Officer
Email: privacy@nexushost.io
Address: 350 Bush Street, Suite 400, San Francisco, CA 94104, USA
Phone: +1 (415) 555-0100

For GDPR inquiries, our EU Representative can be reached at: eu-rep@nexushost.io`,
  },
];

export default function PrivacyPage({ setCurrentPage }: PrivacyPageProps) {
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
            <Shield className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold gradient-text">Privacy Policy</h1>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs text-white/30">Effective date: January 1, 2025</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-xs text-white/30">Last updated: January 1, 2025</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-xs px-2.5 py-0.5 bg-green-500/15 border border-green-500/20 text-green-400 rounded-full font-medium">GDPR compliant</span>
        </div>

        <div className="glass rounded-3xl border border-white/10 p-8 mb-8">
          <p className="text-white/60 leading-relaxed text-sm">
            At NexusHost Inc. ("NexusHost", "we", "us", or "our"), we are committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our cloud hosting platform and related services. Please read this policy carefully. If you disagree with its terms, please discontinue use of our services.
          </p>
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
