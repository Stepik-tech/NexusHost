import { useState, useEffect } from 'react';
import {LayoutDashboard,Server,CreditCard,Settings,Layers,ArrowLeft} from 'lucide-react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import BillingPage from './pages/BillingPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import FeaturesPage from './pages/FeaturesPage';
import { useAuthStore } from './store/authStore';

type Page =
  | 'home'
  | 'pricing'
  | 'features'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'profile'
  | 'billing'
  | 'privacy'
  | 'terms';

const AUTH_PAGES: Page[] = ['dashboard', 'profile', 'billing'];
const NO_NAVBAR_PAGES: Page[] = ['login', 'register'];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const { isAuthenticated } = useAuthStore();

  // Redirect unauthenticated users from protected pages
  useEffect(() => {
    if (!isAuthenticated && AUTH_PAGES.includes(currentPage)) {
      setCurrentPage('login');
    }
  }, [isAuthenticated, currentPage]);

  // Redirect authenticated users away from auth pages
  useEffect(() => {
    if (isAuthenticated && (currentPage === 'login' || currentPage === 'register')) {
      setCurrentPage('dashboard');
    }
  }, [isAuthenticated, currentPage]);

  const navigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showNavbar = !NO_NAVBAR_PAGES.includes(currentPage);
  const portal = isAuthenticated && AUTH_PAGES.includes(currentPage);
  const jumpServers=()=>{navigate('dashboard');requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById('server-inventory')?.scrollIntoView({behavior:'smooth',block:'start'})));};

  return (
    <div className="min-h-screen bg-white">
      {showNavbar && <Navbar currentPage={currentPage} setCurrentPage={navigate} />}

      <div className={portal?'nh-portal-layout':undefined}>
      {portal&&<aside className="nh-sidebar" aria-label="Control panel navigation"><p>Control panel</p>{[{id:'dashboard',label:'Overview',icon:LayoutDashboard},{id:'servers',label:'Servers',icon:Server},{id:'billing',label:'Billing',icon:CreditCard},{id:'profile',label:'Settings',icon:Settings}].map(({id,label,icon:Icon})=><button key={id} className={currentPage===id?'active':''} onClick={()=>id==='servers'?jumpServers():navigate(id)}><Icon size={19}/>{label}</button>)}<hr/><button onClick={()=>navigate('pricing')}><Layers size={19}/>Plans</button><button onClick={()=>navigate('home')}><ArrowLeft size={19}/>Back to website</button></aside>}
      <main className={portal?'nh-portal-main':undefined}>
        {currentPage === 'home' && <HomePage setCurrentPage={navigate} />}
        {currentPage === 'pricing' && <PricingPage setCurrentPage={navigate} />}
        {currentPage === 'features' && <FeaturesPage setCurrentPage={navigate} />}
        {currentPage === 'login' && <AuthPage key="login" mode="login" setCurrentPage={navigate} />}
        {currentPage === 'register' && <AuthPage key="register" mode="register" setCurrentPage={navigate} />}
        {currentPage === 'dashboard' && isAuthenticated && <DashboardPage setCurrentPage={navigate} />}
        {currentPage === 'profile' && isAuthenticated && <ProfilePage setCurrentPage={navigate} />}
        {currentPage === 'billing' && isAuthenticated && <BillingPage setCurrentPage={navigate} />}
        {currentPage === 'privacy' && <PrivacyPage setCurrentPage={navigate} />}
        {currentPage === 'terms' && <TermsPage setCurrentPage={navigate} />}
      </main>
      </div>
    </div>
  );
}
