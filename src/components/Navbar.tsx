import { useState, useEffect } from 'react';
import { Server, Menu, X, ChevronDown, LogOut, CreditCard, Settings, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (p: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = [
    { id: 'home', label: 'Products' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'features', label: 'Features' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'terms', label: 'Terms' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-dark' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center group-hover:bg-indigo-500 transition-colors duration-300">
            <Server className="w-4 h-4 text-black group-hover:text-white transition-colors duration-300" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">NexusHost</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {nav.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`text-sm font-medium transition-colors duration-200 ${
                currentPage === item.id ? 'text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full glass hover:bg-white/10 transition-all duration-200"
              >
                <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full" />
                <span className="text-sm text-white font-medium">{user.name.split(' ')[0]}</span>
                <ChevronDown className="w-3.5 h-3.5 text-white/50" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-12 w-56 glass-dark rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-white/40 mt-0.5">{user.email}</p>
                    <span className="inline-block mt-1.5 text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-medium capitalize">{user.plan}</span>
                  </div>
                  {[
                    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                    { id: 'profile', icon: Settings, label: 'Profile Settings' },
                    { id: 'billing', icon: CreditCard, label: 'Billing' },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => { setCurrentPage(item.id); setProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  ))}
                  <div className="border-t border-white/10">
                    <button
                      onClick={() => { logout(); setProfileOpen(false); setCurrentPage('home'); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={() => setCurrentPage('login')}
                className="text-sm text-white/70 hover:text-white font-medium transition-colors px-4 py-2"
              >
                Sign in
              </button>
              <button
                onClick={() => setCurrentPage('register')}
                className="text-sm font-semibold bg-white text-black px-4 py-2 rounded-full hover:bg-white/90 transition-all duration-200"
              >
                Get started
              </button>
            </>
          )}
        </div>

        {/* Mobile menu */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden glass-dark border-t border-white/10">
          <div className="px-6 py-4 space-y-1">
            {nav.map(item => (
              <button
                key={item.id}
                onClick={() => { setCurrentPage(item.id); setMenuOpen(false); }}
                className="block w-full text-left py-2.5 text-sm text-white/70 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-white/10 pt-3 mt-3 space-y-2">
              {isAuthenticated ? (
                <>
                  <button onClick={() => { setCurrentPage('dashboard'); setMenuOpen(false); }} className="block w-full text-left py-2 text-sm text-white">Dashboard</button>
                  <button onClick={() => { logout(); setCurrentPage('home'); setMenuOpen(false); }} className="block w-full text-left py-2 text-sm text-red-400">Sign out</button>
                </>
              ) : (
                <>
                  <button onClick={() => { setCurrentPage('login'); setMenuOpen(false); }} className="block w-full py-2 text-sm text-white/70">Sign in</button>
                  <button onClick={() => { setCurrentPage('register'); setMenuOpen(false); }} className="block w-full py-2.5 text-sm font-semibold bg-white text-black rounded-full">Get started</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
