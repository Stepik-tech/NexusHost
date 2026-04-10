import { useState } from 'react';
import { User, Mail, Building, Camera, Save, Shield, Key, Bell, CreditCard, ChevronRight, Check } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

interface ProfilePageProps {
  setCurrentPage: (p: string) => void;
}

export default function ProfilePage({ setCurrentPage }: ProfilePageProps) {
  const { user, updateProfile } = useAuthStore();
  const [tab, setTab] = useState<'profile' | 'security' | 'notifications'>('profile');
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', company: user?.company || '' });
  const [saved, setSaved] = useState(false);
  const [notifs, setNotifs] = useState({ email: true, sms: false, downtime: true, billing: true, updates: false });

  if (!user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: form.name, email: form.email, company: form.company });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ] as const;

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="py-8 border-b border-white/10 mb-8">
          <h1 className="text-3xl font-bold text-white">Account settings</h1>
          <p className="text-white/40 text-sm mt-1">Manage your personal information, security and preferences</p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-48 flex-shrink-0">
            <div className="space-y-1">
              {tabs.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all ${tab === t.id ? 'bg-white/10 text-white font-medium' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                >
                  <t.icon className="w-4 h-4" />
                  {t.label}
                </button>
              ))}
              <div className="pt-3 border-t border-white/10 mt-3">
                <button
                  onClick={() => setCurrentPage('billing')}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 transition-all"
                >
                  <CreditCard className="w-4 h-4" />
                  Billing
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {tab === 'profile' && (
              <div className="space-y-6">
                {/* Avatar */}
                <div className="glass rounded-2xl border border-white/10 p-6">
                  <h2 className="text-base font-semibold text-white mb-4">Profile picture</h2>
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-2xl" />
                      <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-indigo-500 rounded-full flex items-center justify-center hover:bg-indigo-400 transition-colors shadow-lg">
                        <Camera className="w-3.5 h-3.5 text-white" />
                      </button>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{user.name}</p>
                      <p className="text-xs text-white/40 mt-0.5">{user.email}</p>
                      <p className="text-xs text-white/25 mt-1">Member since {user.createdAt}</p>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <div className="glass rounded-2xl border border-white/10 p-6">
                  <h2 className="text-base font-semibold text-white mb-5">Personal information</h2>
                  <form onSubmit={handleSave} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Full name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                        <input
                          type="text"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Email address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                        <input
                          type="email"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Company <span className="text-white/20">(optional)</span></label>
                      <div className="relative">
                        <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                        <input
                          type="text"
                          value={form.company}
                          onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                          placeholder="Your company name"
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-all"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all ${saved ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-white/90'}`}
                      >
                        {saved ? <><Check className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save changes</>}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Danger zone */}
                <div className="glass rounded-2xl border border-red-500/15 p-6">
                  <h2 className="text-base font-semibold text-red-400 mb-2">Danger zone</h2>
                  <p className="text-xs text-white/40 mb-4">Once you delete your account, there is no going back.</p>
                  <button className="px-4 py-2.5 bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium rounded-xl hover:bg-red-500/15 transition-colors">
                    Delete account
                  </button>
                </div>
              </div>
            )}

            {tab === 'security' && (
              <div className="space-y-5">
                <div className="glass rounded-2xl border border-white/10 p-6">
                  <h2 className="text-base font-semibold text-white mb-5">Change password</h2>
                  <div className="space-y-4">
                    {['Current password', 'New password', 'Confirm new password'].map(label => (
                      <div key={label}>
                        <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">{label}</label>
                        <div className="relative">
                          <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                          <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>
                    ))}
                    <button className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-xl hover:bg-white/90 transition-all">Update password</button>
                  </div>
                </div>

                <div className="glass rounded-2xl border border-white/10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-base font-semibold text-white">Two-factor authentication</h2>
                      <p className="text-xs text-white/40 mt-0.5">Add an extra layer of security to your account</p>
                    </div>
                    <span className="px-3 py-1 bg-red-500/15 border border-red-500/20 text-red-400 text-xs rounded-full font-medium">Disabled</span>
                  </div>
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-sm font-medium rounded-xl hover:bg-indigo-500/20 transition-all">
                    <Shield className="w-4 h-4" />
                    Enable 2FA
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </button>
                </div>

                <div className="glass rounded-2xl border border-white/10 p-6">
                  <h2 className="text-base font-semibold text-white mb-4">Active sessions</h2>
                  {[
                    { browser: 'Chrome on macOS', ip: '192.168.1.1', when: 'Current session', current: true },
                    { browser: 'Safari on iPhone', ip: '82.147.20.33', when: '2 days ago', current: false },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-white">{s.browser}</p>
                        <p className="text-xs text-white/30">{s.ip} · {s.when}</p>
                      </div>
                      {s.current
                        ? <span className="text-xs text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full border border-green-500/20">Active</span>
                        : <button className="text-xs text-red-400 hover:text-red-300 transition-colors">Revoke</button>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'notifications' && (
              <div className="glass rounded-2xl border border-white/10 p-6">
                <h2 className="text-base font-semibold text-white mb-2">Notification preferences</h2>
                <p className="text-xs text-white/40 mb-6">Choose how and when you receive alerts</p>
                <div className="space-y-5">
                  {[
                    { key: 'email', label: 'Email notifications', desc: 'Receive important alerts via email' },
                    { key: 'sms', label: 'SMS alerts', desc: 'Get critical alerts sent to your phone' },
                    { key: 'downtime', label: 'Downtime alerts', desc: 'Notify when a server goes offline' },
                    { key: 'billing', label: 'Billing reminders', desc: 'Invoice and payment notifications' },
                    { key: 'updates', label: 'Product updates', desc: 'News about new features and changes' },
                  ].map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">{label}</p>
                        <p className="text-xs text-white/35 mt-0.5">{desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifs(n => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                        className={`relative w-11 h-6 rounded-full transition-all duration-300 ${notifs[key as keyof typeof notifs] ? 'bg-indigo-500' : 'bg-white/10'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${notifs[key as keyof typeof notifs] ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-xl hover:bg-white/90 transition-all">
                    <Save className="w-4 h-4" />
                    Save preferences
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
