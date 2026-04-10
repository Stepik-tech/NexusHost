import { Server, Shield, Zap, Globe, Cpu, HardDrive, Activity, Lock, CloudLightning, BarChart3, ArrowRight, Network, RefreshCw, Key } from 'lucide-react';

interface FeaturesPageProps {
  setCurrentPage: (p: string) => void;
}

const features = [
  {
    category: 'Performance',
    icon: Zap,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    title: 'NVMe SSD Storage',
    desc: 'Every server runs on pure NVMe SSD storage — no spinning disks, no hybrid arrays. Expect consistent I/O performance of up to 3 GB/s read and 2 GB/s write.',
    specs: ['Up to 3 GB/s sequential read', 'Sub-millisecond latency', 'IOPS: 500,000+', 'Dedicated storage per server'],
  },
  {
    category: 'Security',
    icon: Shield,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    title: 'Enterprise DDoS Protection',
    desc: 'Always-on, volumetric DDoS mitigation backed by our global network. Traffic scrubbing happens at the edge — your servers never even see the attack.',
    specs: ['Up to 3 Tbps mitigation', 'Sub-second detection', 'L3/L4/L7 protection', 'Zero performance impact'],
  },
  {
    category: 'Network',
    icon: Globe,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    title: 'Global Anycast Network',
    desc: '180+ points of presence across 6 continents. Traffic is automatically routed to the nearest PoP, minimizing latency for users worldwide.',
    specs: ['180+ global PoPs', '< 5ms average latency', 'BGP anycast routing', '99.99% network uptime'],
  },
  {
    category: 'Compute',
    icon: Cpu,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    title: 'Dedicated vCPUs',
    desc: 'Unlike other providers, our vCPUs are never oversubscribed. Each core is reserved exclusively for your workloads — no noisy neighbor problem.',
    specs: ['AMD EPYC / Intel Xeon', 'Zero oversubscription', 'Hyperthreading enabled', 'Up to 64 vCPUs per server'],
  },
  {
    category: 'Storage',
    icon: HardDrive,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    title: 'Automated Backups',
    desc: 'Daily (and hourly on Pro+) encrypted snapshots of your entire server state. Restore to any point with a single click — no data loss, ever.',
    specs: ['AES-256 encryption', 'Incremental snapshots', 'One-click restore', 'Cross-region backup replication'],
  },
  {
    category: 'Network',
    icon: Lock,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    title: 'Private Networking',
    desc: 'Create isolated VLAN networks between your servers at no extra cost. Traffic stays within our backbone — never touches the public internet.',
    specs: ['10 Gbps private bandwidth', 'VLAN isolation', 'Free between servers', 'RFC 1918 addressing'],
  },
  {
    category: 'Operations',
    icon: Activity,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
    title: 'Real-time Monitoring',
    desc: 'Live dashboards for CPU, RAM, disk I/O, and network traffic. Set custom alert thresholds and get notified via email, SMS, or webhook.',
    specs: ['1-second metric resolution', 'Custom alert rules', 'Historical data (90 days)', 'Webhook integrations'],
  },
  {
    category: 'Deployment',
    icon: CloudLightning,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    title: 'One-click Deploy',
    desc: 'Choose from our curated OS library or upload your own custom ISO. Servers are fully provisioned and online in under 60 seconds.',
    specs: ['10+ OS images', 'Custom ISO support', '< 60s provisioning', 'Cloud-init compatible'],
  },
  {
    category: 'Compute',
    icon: BarChart3,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    title: 'Flexible Scaling',
    desc: 'Scale your resources vertically (more CPU/RAM) or horizontally (more servers) on demand. No downtime required for most operations.',
    specs: ['Vertical scaling', 'Horizontal auto-scaling', 'Load balancing included', 'Zero-downtime upgrades'],
  },
  {
    category: 'Networking',
    icon: Network,
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/20',
    title: 'IPv4 & IPv6',
    desc: 'Every server gets a dedicated public IPv4 address and a /64 IPv6 range at no extra cost. Additional IPv4 addresses available from $2/month.',
    specs: ['1 dedicated IPv4 included', '/64 IPv6 range', 'Reverse DNS control', 'Floating IPs available'],
  },
  {
    category: 'Reliability',
    icon: RefreshCw,
    color: 'text-lime-400',
    bg: 'bg-lime-500/10',
    border: 'border-lime-500/20',
    title: 'High Availability',
    desc: 'Deploy across multiple availability zones with automatic failover. If hardware fails, your VMs migrate automatically with minimal interruption.',
    specs: ['Multi-AZ deployment', 'Auto live migration', '< 30s failover time', 'Hardware redundancy'],
  },
  {
    category: 'Developer',
    icon: Key,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    title: 'Powerful API & CLI',
    desc: 'Full REST API with SDKs for Python, Node.js, Go, and Ruby. Automate everything from provisioning to monitoring with our CLI tool.',
    specs: ['RESTful API v2', 'Official CLI tool', 'Terraform provider', 'Webhook events'],
  },
];

export default function FeaturesPage({ setCurrentPage }: FeaturesPageProps) {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-32">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-indigo-600/8 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-6">
            <Server className="w-3.5 h-3.5" />
            Enterprise-grade infrastructure
          </div>
          <h1 className="text-6xl font-bold gradient-text mb-6">Every feature.<br />Nothing missing.</h1>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">
            We've obsessed over every detail of our infrastructure so you don't have to. From hardware selection to network topology — it's all been engineered for excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {features.map((f, i) => (
            <div key={i} className={`glass rounded-2xl border ${f.border} p-6 hover:bg-white/3 transition-all duration-300 group`}>
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-10 h-10 rounded-xl ${f.bg} border ${f.border} flex items-center justify-center flex-shrink-0`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${f.color} mb-1`}>{f.category}</p>
                  <h3 className="font-bold text-white">{f.title}</h3>
                </div>
              </div>
              <p className="text-sm text-white/45 leading-relaxed mb-5">{f.desc}</p>
              <ul className="space-y-1.5">
                {f.specs.map((s, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-white/35">
                    <div className={`w-1 h-1 rounded-full ${f.bg.replace('/10', '/60')}`} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="glass rounded-3xl border border-white/10 p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/8 via-transparent to-purple-600/8" />
          <div className="relative">
            <h2 className="text-4xl font-bold gradient-text mb-4">Ready to experience it?</h2>
            <p className="text-white/40 mb-8 max-w-xl mx-auto">Start with our Free plan — no credit card required. Upgrade when you're ready to scale.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setCurrentPage('register')}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-sm font-bold rounded-full hover:bg-white/90 transition-all hover:scale-105"
              >
                Start for free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setCurrentPage('pricing')}
                className="inline-flex items-center gap-2 px-8 py-4 glass border border-white/10 text-white text-sm font-medium rounded-full hover:bg-white/5 transition-all"
              >
                View pricing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
