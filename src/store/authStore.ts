import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Plan = 'free' | 'starter' | 'pro' | 'enterprise';

export interface Server {
  id: string;
  name: string;
  region: string;
  os: string;
  status: 'running' | 'stopped' | 'provisioning' | 'error';
  cpu: number;
  ram: number;
  storage: number;
  ip: string;
  createdAt: string;
  uptime: string;
  cpuUsage: number;
  ramUsage: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: Plan;
  servers: Server[];
  billingHistory: BillingEntry[];
  createdAt: string;
  company?: string;
}

export interface BillingEntry {
  id: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  description: string;
}

export const PLAN_LIMITS: Record<Plan, { servers: number; cpu: number; ram: number; storage: number; price: number; label: string }> = {
  free:       { servers: 1,  cpu: 1,  ram: 1,   storage: 20,   price: 0,    label: 'Free'       },
  starter:    { servers: 3,  cpu: 2,  ram: 4,   storage: 100,  price: 9,    label: 'Starter'    },
  pro:        { servers: 10, cpu: 8,  ram: 32,  storage: 500,  price: 29,   label: 'Pro'        },
  enterprise: { servers: 50, cpu: 64, ram: 256, storage: 5000, price: 99,   label: 'Enterprise' },
};

const DEMO_SERVERS: Server[] = [
  {
    id: 'srv-001',
    name: 'web-production',
    region: 'EU Frankfurt',
    os: 'Ubuntu 22.04 LTS',
    status: 'running',
    cpu: 4,
    ram: 8,
    storage: 100,
    ip: '185.162.24.17',
    createdAt: '2024-11-01',
    uptime: '99.97%',
    cpuUsage: 34,
    ramUsage: 61,
  },
  {
    id: 'srv-002',
    name: 'db-replica',
    region: 'US New York',
    os: 'Debian 12',
    status: 'running',
    cpu: 2,
    ram: 4,
    storage: 80,
    ip: '45.77.103.22',
    createdAt: '2024-11-15',
    uptime: '99.91%',
    cpuUsage: 18,
    ramUsage: 45,
  },
  {
    id: 'srv-003',
    name: 'staging-env',
    region: 'AP Singapore',
    os: 'CentOS Stream 9',
    status: 'stopped',
    cpu: 2,
    ram: 2,
    storage: 50,
    ip: '139.59.208.11',
    createdAt: '2024-12-03',
    uptime: '98.40%',
    cpuUsage: 0,
    ramUsage: 0,
  },
];

const DEMO_BILLING: BillingEntry[] = [
  { id: 'inv-001', date: '2025-01-01', amount: 29, status: 'paid',    description: 'Pro Plan — January 2025'  },
  { id: 'inv-002', date: '2024-12-01', amount: 29, status: 'paid',    description: 'Pro Plan — December 2024' },
  { id: 'inv-003', date: '2024-11-01', amount: 9,  status: 'paid',    description: 'Starter Plan — Nov 2024'  },
  { id: 'inv-004', date: '2024-10-01', amount: 9,  status: 'paid',    description: 'Starter Plan — Oct 2024'  },
];

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, company?: string) => Promise<boolean>;
  logout: () => void;
  updatePlan: (plan: Plan) => void;
  addServer: (server: Omit<Server, 'id' | 'createdAt' | 'uptime' | 'cpuUsage' | 'ramUsage' | 'ip'>) => void;
  deleteServer: (id: string) => void;
  toggleServer: (id: string) => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email, _password) => {
        await new Promise(r => setTimeout(r, 800));
        const demoUser: User = {
          id: 'usr-' + Math.random().toString(36).slice(2, 9),
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
          email,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=0a0a0a&color=fff&size=128`,
          plan: 'pro',
          servers: DEMO_SERVERS,
          billingHistory: DEMO_BILLING,
          createdAt: '2024-10-01',
          company: 'NexusCorp Ltd.',
        };
        set({ user: demoUser, isAuthenticated: true });
        return true;
      },

      register: async (name, email, _password, company) => {
        await new Promise(r => setTimeout(r, 1000));
        const newUser: User = {
          id: 'usr-' + Math.random().toString(36).slice(2, 9),
          name,
          email,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0a0a0a&color=fff&size=128`,
          plan: 'free',
          servers: [],
          billingHistory: [],
          createdAt: new Date().toISOString().split('T')[0],
          company,
        };
        set({ user: newUser, isAuthenticated: true });
        return true;
      },

      logout: () => set({ user: null, isAuthenticated: false }),

      updatePlan: (plan) => {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, plan } });
      },

      addServer: (serverData) => {
        const { user } = get();
        if (!user) return;
        const newServer: Server = {
          ...serverData,
          id: 'srv-' + Math.random().toString(36).slice(2, 9),
          ip: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
          createdAt: new Date().toISOString().split('T')[0],
          uptime: '100%',
          cpuUsage: 0,
          ramUsage: 0,
          status: 'provisioning',
        };
        set({ user: { ...user, servers: [...user.servers, newServer] } });
        setTimeout(() => {
          const currentUser = get().user;
          if (!currentUser) return;
          set({
            user: {
              ...currentUser,
              servers: currentUser.servers.map(s =>
                s.id === newServer.id ? { ...s, status: 'running', cpuUsage: Math.floor(Math.random()*30), ramUsage: Math.floor(Math.random()*50) } : s
              ),
            },
          });
        }, 3000);
      },

      deleteServer: (id) => {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, servers: user.servers.filter(s => s.id !== id) } });
      },

      toggleServer: (id) => {
        const { user } = get();
        if (!user) return;
        set({
          user: {
            ...user,
            servers: user.servers.map(s =>
              s.id === id ? { ...s, status: s.status === 'running' ? 'stopped' : 'running', cpuUsage: s.status === 'running' ? 0 : Math.floor(Math.random()*40), ramUsage: s.status === 'running' ? 0 : Math.floor(Math.random()*60) } : s
            ),
          },
        });
      },

      updateProfile: (data) => {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, ...data } });
      },
    }),
    { name: 'nexushost-auth' }
  )
);
