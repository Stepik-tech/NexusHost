import { Check, X, Zap, ChevronRight } from 'lucide-react';
import { useAuthStore, PLAN_LIMITS, Plan } from '../store/authStore';

interface PricingPageProps {
  setCurrentPage: (p: string) => void;
}

const planFeatures: Record<Plan, string[]> = {
  free: [
    '1 server',
    '1 vCPU per server',
    '1 GB RAM per server',
    '20 GB NVMe SSD',
    '1 TB bandwidth/mo',
    'Community support',
    'Basic monitoring',
    'Shared network',
  ],
  starter: [
    '3 servers',
    '2 vCPUs per server',
    '4 GB RAM per server',
    '100 GB NVMe SSD',
    '5 TB bandwidth/mo',
    'Email support (48h SLA)',
    'Advanced monitoring',
    'Private networking',
    'Daily backups',
    'Custom OS images',
  ],
  pro: [
    '10 servers',
    '8 vCPUs per server',
    '32 GB RAM per server',
    '500 GB NVMe SSD',
    'Unlimited bandwidth',
    'Priority support (4h SLA)',
    'Full metrics & alerts',
    'Private networking',
    'Hourly backups',
    'Custom OS images',
    'DDoS protection (1 Tbps)',
    'API access',
  ],
  enterprise: [
    '50 servers',
    '64 vCPUs per server',
    '256 GB RAM per server',
    '5 TB NVMe SSD',
    'Unlimited bandwidth',
    'Dedicated support (15min SLA)',
    'Custom dashboards',
    'Private networking',
    'Continuous backups',
    'Custom OS images',
    'DDoS protection (3 Tbps)',
    'Full API access',
    'Custom SLA agreement',
    'On-premise integration',
    'SSO / SAML',
  ],
};

const missingFeatures: Record<Plan, string[]> = {
  free: ['Private networking', 'Daily backups', 'Custom OS images', 'DDoS protection', 'API access'],
  starter: ['DDoS protection', 'API access'],
  pro: [],
  enterprise: [],
};

const comparisons = [
  { feature: 'Servers', free: '1', starter: '3', pro: '10', enterprise: '50' },
  { feature: 'vCPUs per server', free: '1', starter: '2', pro: '8', enterprise: '64' },
  { feature: 'RAM per server', free: '1 GB', starter: '4 GB', pro: '32 GB', enterprise: '256 GB' },
  { feature: 'SSD storage', free: '20 GB', starter: '100 GB', pro: '500 GB', enterprise: '5 TB' },
  { feature: 'Bandwidth', free: '1 TB', starter: '5 TB', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Private networking', free: false, starter: true, pro: true, enterprise: true },
  { feature: 'Daily backups', free: false, starter: true, pro: true, enterprise: true },
  { feature: 'Custom OS images', free: false, starter: true, pro: true, enterprise: true },
  { feature: 'DDoS protection', free: false, starter: false, pro: true, enterprise: true },
  { feature: 'API access', free: false, starter: false, pro: true, enterprise: true },
  { feature: 'SSO / SAML', free: false, starter: false, pro: false, enterprise: true },
  { feature: 'Custom SLA', free: false, starter: false, pro: false, enterprise: true },
];

export default function PricingPage({ setCurrentPage }: PricingPageProps) {
  const { isAuthenticated, user, updatePlan } = useAuthStore();

  const handleSelectPlan = (plan: Plan) => {
    if (!isAuthenticated) { setCurrentPage('register'); return; }
    updatePlan(plan);
    setCurrentPage('dashboard');
  };

  const plans: Plan[] = ['free', 'starter', 'pro', 'enterprise'];
  const highlighted: Plan = 'pro';

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-32">
      {/* BG */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/8 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-6">
            <Zap className="w-3.5 h-3.5" />
            Simple, transparent pricing
          </div>
          <h1 className="text-6xl font-bold gradient-text mb-6">Choose your plan</h1>
          <p className="text-lg text-white/40 max-w-xl mx-auto">Start free, scale as you grow. No hidden fees, no surprises.</p>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {plans.map((plan) => {
            const limits = PLAN_LIMITS[plan];
            const isPopular = plan === highlighted;
            const isCurrent = isAuthenticated && user?.plan === plan;
            const feats = planFeatures[plan];
            const missing = missingFeatures[plan];

            return (
              <div
                key={plan}
                className={`relative rounded-3xl p-6 border transition-all duration-300 ${
                  isPopular
                    ? 'bg-indigo-950/40 border-indigo-500/40 shadow-2xl shadow-indigo-500/10'
                    : 'glass border-white/8 hover:border-white/15'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-indigo-500 text-white text-xs font-bold rounded-full shadow-lg shadow-indigo-500/40">Most Popular</span>
                  </div>
                )}

                {isCurrent && (
                  <div className="absolute -top-3 right-4">
                    <span className="px-3 py-1 bg-green-500/20 border border-green-500/40 text-green-400 text-xs font-medium rounded-full">Current plan</span>
                  </div>
                )}

                <div className="mb-6">
                  <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${isPopular ? 'text-indigo-400' : 'text-white/40'}`}>{limits.label}</p>
                  <div className="flex items-end gap-1 mb-1">
                    <span className="text-5xl font-bold text-white">${limits.price}</span>
                    <span className="text-white/40 text-sm mb-2">/mo</span>
                  </div>
                  <p className="text-xs text-white/30">{plan === 'free' ? 'Forever free' : 'Billed monthly'}</p>
                </div>

                <button
                  onClick={() => handleSelectPlan(plan)}
                  disabled={isCurrent}
                  className={`w-full py-3 rounded-2xl text-sm font-semibold transition-all duration-200 mb-6 ${
                    isCurrent
                      ? 'bg-white/5 text-white/30 cursor-not-allowed'
                      : isPopular
                      ? 'bg-indigo-500 hover:bg-indigo-400 text-white hover:scale-105'
                      : 'bg-white/8 hover:bg-white/15 text-white'
                  }`}
                >
                  {isCurrent ? 'Current plan' : plan === 'enterprise' ? 'Contact sales' : 'Get started'}
                </button>

                <div className="space-y-2.5">
                  {feats.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isPopular ? 'text-indigo-400' : 'text-white/50'}`} />
                      <span className="text-sm text-white/70">{f}</span>
                    </div>
                  ))}
                  {missing.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5 opacity-30">
                      <X className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/30" />
                      <span className="text-sm text-white/30 line-through">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison table */}
        <div className="glass rounded-3xl border border-white/10 overflow-hidden">
          <div className="px-8 py-6 border-b border-white/10">
            <h2 className="text-2xl font-bold text-white">Full plan comparison</h2>
            <p className="text-sm text-white/40 mt-1">Everything you get with each plan</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-8 py-4 text-sm font-medium text-white/40 w-1/3">Feature</th>
                  {plans.map(p => (
                    <th key={p} className={`text-center px-4 py-4 text-sm font-semibold ${p === highlighted ? 'text-indigo-400' : 'text-white/70'}`}>
                      {PLAN_LIMITS[p].label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-8 py-4 text-sm text-white/60">{row.feature}</td>
                    {plans.map(p => {
                      const val = row[p as keyof typeof row];
                      return (
                        <td key={p} className="text-center px-4 py-4">
                          {typeof val === 'boolean' ? (
                            val
                              ? <Check className={`w-4 h-4 mx-auto ${p === highlighted ? 'text-indigo-400' : 'text-green-500'}`} />
                              : <X className="w-4 h-4 mx-auto text-white/20" />
                          ) : (
                            <span className={`text-sm font-medium ${p === highlighted ? 'text-indigo-300' : 'text-white/70'}`}>{val as string}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-24 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">Frequently asked questions</h2>
            {[
              { q: 'Can I upgrade or downgrade my plan?', a: 'Yes, you can change your plan at any time. Upgrades take effect immediately, downgrades apply at the end of the billing cycle.' },
              { q: 'What happens if I exceed my server limit?', a: 'You\'ll receive a notification before reaching your limit. You can upgrade your plan or delete unused servers to stay within your quota.' },
              { q: 'Is there a free trial for paid plans?', a: 'Our Free plan is perpetually free. For paid plans, we offer a 14-day money-back guarantee, no questions asked.' },
              { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, PayPal, SEPA direct debit, and wire transfer for Enterprise plans.' },
              { q: 'Can I use my own OS images?', a: 'Yes, from the Starter plan and above you can upload custom ISO images or use our snapshot/restore system.' },
            ].map((item, i) => (
              <div key={i} className="py-5 border-b border-white/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-white mb-2">{item.q}</p>
                    <p className="text-sm text-white/40 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="glass rounded-3xl border border-white/10 p-8 flex flex-col justify-between h-fit mt-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4">Enterprise</p>
              <h3 className="text-2xl font-bold text-white mb-4">Need a custom solution?</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-6">
                Our Enterprise plan offers custom SLAs, dedicated hardware, on-premise integration, and a dedicated account manager. Let's build something together.
              </p>
              <ul className="space-y-3 mb-8">
                {['Custom hardware configurations', 'Dedicated account manager', 'On-premise hybrid setup', 'Custom SLA & contract', '15-minute support response'].map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/60">
                    <Check className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => handleSelectPlan('enterprise')}
              className="w-full py-3.5 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              Talk to sales
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
