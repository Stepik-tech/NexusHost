import { CreditCard, Download, Check, Zap, ChevronRight, AlertCircle } from 'lucide-react';
import { useAuthStore, PLAN_LIMITS, Plan } from '../store/authStore';

interface BillingPageProps {
  setCurrentPage: (p: string) => void;
}

export default function BillingPage({ setCurrentPage }: BillingPageProps) {
  const { user, updatePlan } = useAuthStore();
  if (!user) return null;

  const limits = PLAN_LIMITS[user.plan as Plan];
  const nextBilling = new Date();
  nextBilling.setMonth(nextBilling.getMonth() + 1);

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="py-8 border-b border-white/10 mb-8">
          <h1 className="text-3xl font-bold text-white">Billing & Subscription</h1>
          <p className="text-white/40 text-sm mt-1">Manage your plan, payment methods and invoices</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Current plan */}
          <div className="lg:col-span-2 glass rounded-2xl border border-white/10 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Current subscription</p>
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <h2 className="text-2xl font-bold text-white capitalize">{user.plan} Plan</h2>
                  <span className="px-2.5 py-0.5 bg-green-500/15 border border-green-500/20 text-green-400 text-xs rounded-full font-medium">Active</span>
                </div>
                <p className="text-white/40 text-sm">
                  {limits.price === 0 ? 'Free forever' : `$${limits.price}/month · Next billing ${nextBilling.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`}
                </p>
              </div>
              <span className="text-3xl font-bold text-white">${limits.price}<span className="text-sm text-white/40 font-normal">/mo</span></span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: 'Servers', val: `${user.servers.length}/${limits.servers}` },
                { label: 'vCPUs', val: `${limits.cpu} per server` },
                { label: 'RAM', val: `${limits.ram} GB per server` },
              ].map(r => (
                <div key={r.label} className="bg-white/3 rounded-xl p-3">
                  <p className="text-base font-bold text-white">{r.val}</p>
                  <p className="text-xs text-white/30 mt-0.5">{r.label}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => setCurrentPage('pricing')} className="flex items-center gap-2 px-4 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold rounded-xl transition-all">
                <Zap className="w-4 h-4" /> Upgrade plan
              </button>
              {user.plan !== 'free' && (
                <button onClick={() => updatePlan('free')} className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white text-sm font-medium rounded-xl transition-all">
                  Cancel subscription
                </button>
              )}
            </div>
          </div>

          {/* Payment method */}
          <div className="glass rounded-2xl border border-white/10 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Payment method</p>
            {user.plan !== 'free' ? (
              <div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/8 mb-4">
                  <CreditCard className="w-5 h-5 text-white/50" />
                  <div>
                    <p className="text-sm font-medium text-white">•••• •••• •••• 4242</p>
                    <p className="text-xs text-white/30">Expires 04/27</p>
                  </div>
                </div>
                <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white/60 text-sm rounded-xl transition-all">Update card</button>
              </div>
            ) : (
              <div className="text-center py-6">
                <CreditCard className="w-8 h-8 text-white/15 mx-auto mb-3" />
                <p className="text-sm text-white/30 mb-4">No payment method</p>
                <button onClick={() => setCurrentPage('pricing')} className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 justify-center mx-auto transition-colors">
                  Add payment method <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Upgrade cards */}
        {user.plan !== 'enterprise' && (
          <div className="glass rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white mb-1">Unlock more with a higher plan</p>
                <p className="text-sm text-white/40 mb-4">More servers, better performance, priority support — starting from $9/month.</p>
                <div className="flex flex-wrap gap-2">
                  {(['starter', 'pro', 'enterprise'] as Plan[]).filter(p => p !== user.plan).map(plan => (
                    <button
                      key={plan}
                      onClick={() => { updatePlan(plan); }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs font-medium rounded-full hover:bg-indigo-500/25 transition-all capitalize"
                    >
                      <Check className="w-3 h-3" />
                      Switch to {PLAN_LIMITS[plan].label} (${PLAN_LIMITS[plan].price}/mo)
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Invoice history */}
        <div className="glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Invoice history</h2>
              <p className="text-xs text-white/40 mt-0.5">Download your past invoices for accounting</p>
            </div>
          </div>

          {user.billingHistory.length === 0 ? (
            <div className="p-12 text-center">
              <AlertCircle className="w-8 h-8 text-white/15 mx-auto mb-3" />
              <p className="text-white/30 text-sm">No invoices yet</p>
            </div>
          ) : (
            <div>
              {user.billingHistory.map((inv, i) => (
                <div key={inv.id} className={`flex items-center px-6 py-4 ${i < user.billingHistory.length - 1 ? 'border-b border-white/5' : ''} hover:bg-white/2 transition-colors`}>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{inv.description}</p>
                    <p className="text-xs text-white/35 mt-0.5">{new Date(inv.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} · {inv.id.toUpperCase()}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      inv.status === 'paid' ? 'bg-green-500/15 text-green-400 border border-green-500/20' :
                      inv.status === 'pending' ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/20' :
                      'bg-red-500/15 text-red-400 border border-red-500/20'
                    }`}>{inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}</span>
                    <span className="text-sm font-semibold text-white w-14 text-right">${inv.amount}</span>
                    <button className="text-white/25 hover:text-white transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
