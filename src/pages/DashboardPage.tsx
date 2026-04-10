import { useState } from 'react';
import {
  Server, Plus, Activity, Cpu, HardDrive, Globe, Play, Square, Trash2,
  AlertCircle, ChevronRight, TrendingUp, Shield, Zap, RefreshCw, X
} from 'lucide-react';
import { useAuthStore, PLAN_LIMITS, Plan } from '../store/authStore';

interface DashboardPageProps {
  setCurrentPage: (p: string) => void;
}

const osOptions = ['Ubuntu 22.04 LTS', 'Ubuntu 20.04 LTS', 'Debian 12', 'Debian 11', 'CentOS Stream 9', 'AlmaLinux 9', 'Rocky Linux 9', 'Fedora 40', 'Arch Linux'];
const regionOptions = ['EU Frankfurt', 'EU Amsterdam', 'US New York', 'US Los Angeles', 'AP Singapore', 'AP Tokyo', 'AP Sydney', 'SA São Paulo', 'IN Mumbai'];

const statusColors = {
  running: 'bg-green-500',
  stopped: 'bg-white/30',
  provisioning: 'bg-yellow-500',
  error: 'bg-red-500',
};
const statusText = {
  running: 'Running',
  stopped: 'Stopped',
  provisioning: 'Provisioning...',
  error: 'Error',
};

export default function DashboardPage({ setCurrentPage }: DashboardPageProps) {
  const { user, addServer, deleteServer, toggleServer } = useAuthStore();
  const [showCreate, setShowCreate] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [newServer, setNewServer] = useState({ name: '', region: regionOptions[0], os: osOptions[0] });
  const [creating, setCreating] = useState(false);

  if (!user) return null;

  const limits = PLAN_LIMITS[user.plan as Plan];
  const canCreate = user.servers.length < limits.servers;
  const runningServers = user.servers.filter(s => s.status === 'running').length;
  const totalCpu = user.servers.reduce((a, s) => a + (s.status === 'running' ? s.cpuUsage : 0), 0);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServer.name.trim()) return;
    setCreating(true);
    await new Promise(r => setTimeout(r, 500));
    addServer({ name: newServer.name.trim(), region: newServer.region, os: newServer.os, cpu: limits.cpu, ram: limits.ram, storage: limits.storage, status: 'provisioning' });
    setShowCreate(false);
    setNewServer({ name: '', region: regionOptions[0], os: osOptions[0] });
    setCreating(false);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between py-8 border-b border-white/10 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-white/40 text-sm mt-1">Welcome back, {user.name.split(' ')[0]} 👋</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
              <span className="text-xs text-white/40">Plan:</span>
              <span className="text-xs font-semibold text-indigo-400 capitalize">{user.plan}</span>
              <button onClick={() => setCurrentPage('pricing')} className="text-xs text-white/30 hover:text-white transition-colors ml-1">Upgrade</button>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              disabled={!canCreate}
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-white/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" />
              New server
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Server, label: 'Total servers', value: `${user.servers.length} / ${limits.servers}`, sub: `${limits.servers - user.servers.length} slots available`, color: 'text-indigo-400' },
            { icon: Activity, label: 'Running', value: `${runningServers}`, sub: `${user.servers.length - runningServers} stopped`, color: 'text-green-400' },
            { icon: Cpu, label: 'Avg CPU load', value: runningServers ? `${Math.round(totalCpu / runningServers)}%` : '—', sub: 'Across running servers', color: 'text-orange-400' },
            { icon: Shield, label: 'Uptime SLA', value: '99.99%', sub: 'Last 30 days', color: 'text-blue-400' },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-5 border border-white/8">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                <TrendingUp className="w-3.5 h-3.5 text-white/20" />
              </div>
              <p className="text-2xl font-bold text-white mb-0.5">{stat.value}</p>
              <p className="text-xs text-white/30">{stat.label}</p>
              <p className="text-xs text-white/20 mt-1">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Plan usage bar */}
        <div className="glass rounded-2xl p-5 border border-white/8 mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-white/60">Server quota usage</span>
            <button onClick={() => setCurrentPage('pricing')} className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
              Upgrade plan <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-700"
                style={{ width: `${(user.servers.length / limits.servers) * 100}%` }}
              />
            </div>
            <span className="text-sm text-white/40 font-mono tabular-nums">{user.servers.length}/{limits.servers}</span>
          </div>
        </div>

        {/* Server list */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-white">Your servers</h2>
            <button className="text-white/30 hover:text-white transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {user.servers.length === 0 ? (
            <div className="glass rounded-3xl border border-white/10 border-dashed p-16 text-center">
              <Server className="w-10 h-10 text-white/20 mx-auto mb-4" />
              <p className="text-white/40 font-medium mb-2">No servers yet</p>
              <p className="text-white/20 text-sm mb-6">Deploy your first server in 60 seconds</p>
              <button
                onClick={() => setShowCreate(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-sm font-semibold rounded-full hover:bg-white/90 transition-all"
              >
                <Plus className="w-4 h-4" />
                Create server
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {user.servers.map(server => (
                <div key={server.id} className="glass rounded-2xl border border-white/8 hover:border-white/15 transition-all duration-200 p-5">
                  <div className="flex items-center gap-4">
                    {/* Status indicator */}
                    <div className="relative flex-shrink-0">
                      <div className={`w-10 h-10 rounded-xl ${server.status === 'running' ? 'bg-green-500/10' : server.status === 'provisioning' ? 'bg-yellow-500/10' : 'bg-white/5'} flex items-center justify-center`}>
                        <Server className={`w-5 h-5 ${server.status === 'running' ? 'text-green-400' : server.status === 'provisioning' ? 'text-yellow-400' : 'text-white/30'}`} />
                      </div>
                      <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-black ${statusColors[server.status]} ${server.status === 'running' ? 'animate-pulse' : ''}`} />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-white text-sm">{server.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${server.status === 'running' ? 'bg-green-500/15 text-green-400' : server.status === 'provisioning' ? 'bg-yellow-500/15 text-yellow-400' : 'bg-white/8 text-white/40'}`}>
                          {statusText[server.status]}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-white/35">
                        <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{server.region}</span>
                        <span>{server.os}</span>
                        <span className="font-mono">{server.ip}</span>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="hidden md:flex items-center gap-6">
                      {[
                        { icon: Cpu, label: 'CPU', value: server.status === 'running' ? `${server.cpuUsage}%` : '—', color: server.cpuUsage > 80 ? 'text-red-400' : server.cpuUsage > 60 ? 'text-orange-400' : 'text-white/60' },
                        { icon: HardDrive, label: 'RAM', value: server.status === 'running' ? `${server.ramUsage}%` : '—', color: server.ramUsage > 80 ? 'text-red-400' : server.ramUsage > 60 ? 'text-orange-400' : 'text-white/60' },
                        { icon: Zap, label: 'Uptime', value: server.uptime, color: 'text-white/60' },
                      ].map((m, i) => (
                        <div key={i} className="text-center">
                          <div className="flex items-center gap-1 justify-center mb-0.5">
                            <m.icon className="w-3 h-3 text-white/25" />
                            <span className="text-xs text-white/25">{m.label}</span>
                          </div>
                          <span className={`text-sm font-semibold ${m.color}`}>{m.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => toggleServer(server.id)}
                        disabled={server.status === 'provisioning'}
                        title={server.status === 'running' ? 'Stop server' : 'Start server'}
                        className={`p-2 rounded-xl transition-all ${server.status === 'running' ? 'hover:bg-orange-500/10 hover:text-orange-400 text-white/40' : 'hover:bg-green-500/10 hover:text-green-400 text-white/40'} disabled:opacity-30 disabled:cursor-not-allowed`}
                      >
                        {server.status === 'running' ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(server.id)}
                        title="Delete server"
                        className="p-2 rounded-xl text-white/40 hover:bg-red-500/10 hover:text-red-400 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress bars for running */}
                  {server.status === 'running' && (
                    <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-3">
                      {[
                        { label: 'CPU', val: server.cpuUsage, color: server.cpuUsage > 80 ? 'bg-red-500' : 'bg-indigo-500' },
                        { label: 'RAM', val: server.ramUsage, color: server.ramUsage > 80 ? 'bg-red-500' : 'bg-purple-500' },
                      ].map(m => (
                        <div key={m.label}>
                          <div className="flex justify-between text-xs text-white/30 mb-1.5">
                            <span>{m.label}</span><span>{m.val}%</span>
                          </div>
                          <div className="bg-white/5 rounded-full h-1.5 overflow-hidden">
                            <div className={`h-full ${m.color} rounded-full transition-all duration-1000`} style={{ width: `${m.val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {server.status === 'provisioning' && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 text-xs text-yellow-400/70">
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        Provisioning server, this usually takes under 60 seconds...
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {!canCreate && (
            <div className="mt-5 flex items-start gap-3 px-5 py-4 bg-orange-500/8 border border-orange-500/20 rounded-2xl">
              <AlertCircle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-orange-400">Server limit reached</p>
                <p className="text-xs text-white/40 mt-0.5">Your {user.plan} plan allows {limits.servers} server{limits.servers > 1 ? 's' : ''}. <button onClick={() => setCurrentPage('pricing')} className="text-indigo-400 hover:text-indigo-300 transition-colors">Upgrade your plan</button> to add more.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create server modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-dark rounded-3xl border border-white/15 w-full max-w-md p-8 shadow-2xl shadow-black">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Deploy new server</h3>
                <p className="text-xs text-white/40 mt-0.5">Configure and launch in seconds</p>
              </div>
              <button onClick={() => setShowCreate(false)} className="text-white/30 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Server name</label>
                <input
                  type="text"
                  required
                  value={newServer.name}
                  onChange={e => setNewServer(n => ({ ...n, name: e.target.value }))}
                  placeholder="e.g. web-production"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Region</label>
                <select
                  value={newServer.region}
                  onChange={e => setNewServer(n => ({ ...n, region: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                >
                  {regionOptions.map(r => <option key={r} value={r} className="bg-zinc-900">{r}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Operating system</label>
                <select
                  value={newServer.os}
                  onChange={e => setNewServer(n => ({ ...n, os: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                >
                  {osOptions.map(o => <option key={o} value={o} className="bg-zinc-900">{o}</option>)}
                </select>
              </div>

              {/* Plan specs */}
              <div className="glass rounded-xl p-4 border border-white/8">
                <p className="text-xs text-white/40 mb-3">Resources (based on your {user.plan} plan)</p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: 'vCPUs', val: `${limits.cpu}` },
                    { label: 'RAM', val: `${limits.ram} GB` },
                    { label: 'SSD', val: `${limits.storage} GB` },
                  ].map(r => (
                    <div key={r.label} className="bg-white/3 rounded-lg py-2">
                      <p className="text-base font-bold text-white">{r.val}</p>
                      <p className="text-xs text-white/30">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={creating}
                className="w-full py-3.5 bg-white text-black text-sm font-bold rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {creating ? <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <>Deploy server <Zap className="w-4 h-4" /></>}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirm modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-dark rounded-3xl border border-white/15 w-full max-w-sm p-8 shadow-2xl shadow-black text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
              <Trash2 className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Delete server?</h3>
            <p className="text-sm text-white/40 mb-7">This action cannot be undone. All data on this server will be permanently deleted.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-3 bg-white/8 hover:bg-white/12 text-white text-sm font-medium rounded-xl transition-all">Cancel</button>
              <button
                onClick={() => { deleteServer(deleteConfirm); setDeleteConfirm(null); }}
                className="flex-1 py-3 bg-red-500 hover:bg-red-400 text-white text-sm font-bold rounded-xl transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
