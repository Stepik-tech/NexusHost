import {useEffect,useState} from 'react';
import {Home,Server,Plus,Shield,User,CreditCard,LogOut,ChevronDown,ArrowLeft} from 'lucide-react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import AuthPage from './pages/AuthPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import FeaturesPage from './pages/FeaturesPage';
import ControlPage from './pages/ControlPage';
import OrderPage from './pages/OrderPage';
import ServerDetails from './pages/ServerDetails';
import AccountPanel from './pages/AccountPanel';
import VpnPage from './pages/VpnPage';
import {useAuthStore} from './store/authStore';
const local=location.origin==='http://127.0.0.1:18764';
const panelPages=['dashboard','servers','order','server','profile','billing','vpn'];
export default function App(){
 const {isAuthenticated,user,logout}=useAuthStore();
 const [page,setPage]=useState(local?'vpn':'home'),[server,setServer]=useState(''),[menu,setMenu]=useState(false);
 const portal=panelPages.includes(page)&&(isAuthenticated||(local&&page==='vpn'));
 function navigate(p:string){setMenu(false);setPage(p);window.scrollTo(0,0)}
 useEffect(()=>{if(panelPages.includes(page)&&!isAuthenticated&&!(local&&page==='vpn'))setPage('login');if(isAuthenticated&&['login','register'].includes(page))setPage('dashboard')},[page,isAuthenticated]);
 function openServer(id:string){setServer(id);navigate('server')}
 const links=[{id:'dashboard',label:'Главная',icon:Home},{id:'servers',label:'Мои VPS / VDS',icon:Server},{id:'order',label:'Заказать VPS',icon:Plus},{id:'vpn',label:'VPN / внешний VPS',icon:Shield},{id:'billing',label:'Платежи',icon:CreditCard},{id:'profile',label:'Мой аккаунт',icon:User}];
 if(portal)return <div className="cp-shell"><header className="cp-header"><button className="cp-brand" onClick={()=>navigate(local?'vpn':'dashboard')}><span className="nh-logo"/> <span>NexusHost<small>Панель управления</small></span></button><span className="cp-header-label">{local?'Локальная панель':'Личный кабинет'}</span><div className="cp-account-menu"><button aria-expanded={menu} className="cp-account-button" onClick={()=>setMenu(!menu)}><User size={17}/>{user?.name||'Локальный администратор'}<ChevronDown size={15}/></button>{menu&&<div className="cp-dropdown">{isAuthenticated&&<><button onClick={()=>navigate('profile')}><User size={16}/>Мой аккаунт</button><button onClick={()=>navigate('billing')}><CreditCard size={16}/>Платежи</button></>}<button onClick={()=>navigate('vpn')}><Shield size={16}/>VPN</button><button onClick={()=>navigate('home')}><ArrowLeft size={16}/>На сайт</button>{isAuthenticated&&<button onClick={()=>{logout();navigate(local?'vpn':'home')}}><LogOut size={16}/>Выйти</button>}</div>}</div></header>
 <aside className="cp-sidebar" aria-label="Разделы панели">{links.filter(l=>isAuthenticated||l.id==='vpn').map(({id,label,icon:Icon})=><button key={id} className={page===id||(page==='server'&&id==='servers')?'active':''} onClick={()=>navigate(id)}><Icon size={17}/>{label}</button>)}<div className="cp-sidebar-note">{local?'Локальный доступ':'Демо-режим'}</div></aside>
 <main className="cp-main">{(page==='dashboard'||page==='servers')&&<ControlPage navigate={navigate} openServer={openServer} listOnly={page==='servers'}/>}
 {page==='order'&&<OrderPage back={()=>navigate('servers')} openVpn={()=>navigate('vpn')}/>}
 {page==='server'&&<ServerDetails key={server} id={server} back={()=>navigate('servers')} openVpn={()=>navigate('vpn')}/>}
 {page==='vpn'&&<VpnPage/>}{page==='profile'&&<AccountPanel key="profile" go={navigate}/>}
 {page==='billing'&&<AccountPanel key="billing" billing go={navigate}/>}</main></div>;
 return <div className="min-h-screen bg-white">{!['login','register'].includes(page)&&<Navbar currentPage={page} setCurrentPage={navigate}/>}<main>
 {page==='home'&&<HomePage setCurrentPage={navigate}/>}
 {page==='pricing'&&<PricingPage setCurrentPage={navigate}/>}
 {page==='features'&&<FeaturesPage setCurrentPage={navigate}/>}
 {page==='login'&&<AuthPage key="login" mode="login" setCurrentPage={navigate}/>}
 {page==='register'&&<AuthPage key="register" mode="register" setCurrentPage={navigate}/>}
 {page==='privacy'&&<PrivacyPage setCurrentPage={navigate}/>}
 {page==='terms'&&<TermsPage setCurrentPage={navigate}/>}
 </main></div>
}