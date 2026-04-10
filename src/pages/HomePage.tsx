import { useState, useEffect } from 'react';
import { Server, Shield, Zap, Globe, ArrowRight, ChevronRight, Cpu, HardDrive, Activity, Lock, CloudLightning, BarChart3 } from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (p: string) => void;
}

const stats = [
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '12 ms', label: 'Avg. latency' },
  { value: '180+', label: 'Global locations' },
  { value: '50K+', label: 'Active servers' },
];

const features = [
  { icon: Zap, title: 'NVMe SSD Storage', desc: 'Ultra-fast NVMe storage for maximum I/O performance on every plan.' },
  { icon: Shield, title: 'DDoS Protection', desc: 'Always-on DDoS mitigation up to 3 Tbps. Your services stay online.' },
  { icon: Globe, title: 'Global Network', desc: '180+ PoPs worldwide. Route traffic to the closest node automatically.' },
  { icon: Cpu, title: 'Dedicated vCPUs', desc: 'Reserved CPU cores — no sharing, no throttling, pure performance.' },
  { icon: Lock, title: 'Private Networking', desc: 'Encrypted VLAN isolation between your servers at zero cost.' },
  { icon: BarChart3, title: 'Real-time Metrics', desc: 'Monitor CPU, RAM, network and disk with live dashboards and alerts.' },
  { icon: CloudLightning, title: 'One-click Deploy', desc: 'Deploy Ubuntu, Debian, CentOS or custom images in under 60 seconds.' },
  { icon: Activity, title: '24/7 Support', desc: 'Expert support engineers available around the clock, every day.' },
  { icon: HardDrive, title: 'Automated Backups', desc: 'Daily encrypted snapshots with one-click restore for peace of mind.' },
];

const regions = ['🇩🇪 Frankfurt', '🇺🇸 New York', '🇸🇬 Singapore', '🇬🇧 London', '🇯🇵 Tokyo', '🇦🇺 Sydney', '🇧🇷 São Paulo', '🇮🇳 Mumbai'];

export default function HomePage({ setCurrentPage }: HomePageProps) {
  const [activeRegion, setActiveRegion] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveRegion(r => (r + 1) % regions.length), 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <img src="/hero-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-indigo-600/10 blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-purple-600/8 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-blue-600/8 blur-[80px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:72px_72px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Now serving 50,000+ servers worldwide
            <ChevronRight className="w-3.5 h-3.5" />
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-[1.05]">
            <span className="gradient-text">Infrastructure</span>
            <br />
            <span className="text-white">that scales with</span>
            <br />
            <span className="gradient-text-blue">your ambitions.</span>
          </h1>

          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Deploy enterprise-grade cloud servers in seconds. Fully managed, globally distributed, and built for teams that demand reliability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentPage('register')}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-sm font-semibold rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105"
            >
              Start for free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setCurrentPage('pricing')}
              className="inline-flex items-center gap-2 px-8 py-4 glass border border-white/10 text-white text-sm font-medium rounded-full hover:bg-white/5 transition-all duration-300"
            >
              View pricing
              <ChevronRight className="w-4 h-4 text-white/50" />
            </button>
          </div>

          {/* Rotating regions */}
          <div className="mt-16 flex items-center justify-center gap-3">
            <span className="text-xs text-white/30 font-medium">AVAILABLE IN</span>
            <div className="glass px-4 py-2 rounded-full min-w-40 text-center transition-all duration-500">
              <span className="text-sm font-medium text-white">{regions[activeRegion]}</span>
            </div>
          </div>
        </div>

        {/* Hero terminal card */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 hidden lg:block w-full max-w-2xl px-6">
          <div className="glass rounded-2xl overflow-hidden border border-white/10">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/2">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs text-white/30 font-mono">nexushost — bash</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-1.5">
              <p><span className="text-indigo-400">$</span> <span className="text-white/70">nexus server create --name web-prod --region eu-frankfurt --plan pro</span></p>
              <p className="text-white/40">→ Provisioning server... <span className="text-green-400">Done (12s)</span></p>
              <p className="text-white/40">→ IP assigned: <span className="text-white">185.162.24.17</span></p>
              <p className="text-white/40">→ SSH: <span className="text-white">ssh root@185.162.24.17</span></p>
              <p><span className="text-indigo-400">$</span> <span className="text-white/30">█</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-white/10 py-16">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-4xl font-bold gradient-text-blue mb-2">{s.value}</p>
              <p className="text-sm text-white/40 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-4">Everything you need</p>
            <h2 className="text-5xl font-bold gradient-text mb-6">Built for performance.</h2>
            <p className="text-lg text-white/40 max-w-xl mx-auto">Every feature engineered to give you an unfair advantage over legacy hosting providers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className="glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 group border border-white/0 hover:border-white/10">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center mb-4 group-hover:bg-indigo-500/25 transition-colors">
                  <f.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glass rounded-3xl p-16 border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-purple-600/10" />
            <div className="relative">
              <h2 className="text-5xl font-bold gradient-text mb-6">Ready to deploy?</h2>
              <p className="text-lg text-white/40 mb-10">Join 50,000+ developers and teams who trust NexusHost with their infrastructure.</p>
              <button
                onClick={() => setCurrentPage('register')}
                className="group inline-flex items-center gap-2 px-10 py-4 bg-white text-black text-sm font-bold rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105"
              >
                Get started free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-white/25 mt-4">No credit card required · Cancel anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
                  <Server className="w-3.5 h-3.5 text-black" />
                </div>
                <span className="font-bold text-white">NexusHost</span>
              </div>
              <p className="text-sm text-white/35 leading-relaxed max-w-xs">Enterprise cloud infrastructure for ambitious teams. Built for scale, security, and speed.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'DPA', 'Security'] },
            ].map(col => (
              <div key={col.title}>
                <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link}>
                      <button
                        onClick={() => {
                          if (link === 'Privacy Policy') setCurrentPage('privacy');
                          else if (link === 'Terms of Service') setCurrentPage('terms');
                          else if (link === 'Pricing') setCurrentPage('pricing');
                        }}
                        className="text-sm text-white/35 hover:text-white transition-colors"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/25">© 2025 NexusHost Inc. All rights reserved.</p>
            <p className="text-xs text-white/25">Status: <span className="text-green-400">All systems operational</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
