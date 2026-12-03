import { Server } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
interface NavbarProps { currentPage:string; setCurrentPage:(p:string)=>void }
export default function Navbar({currentPage,setCurrentPage}:NavbarProps){
 const {isAuthenticated,user,logout}=useAuthStore();
 const links=isAuthenticated?[['dashboard','Overview'],['pricing','Plans'],['profile','Account'],['billing','Billing']]:[['home','Products'],['features','Features'],['pricing','Pricing']];
 return <header className="nx-header"><nav className="nx-shell nx-nav" aria-label="Main navigation">
 <button className="nx-brand" onClick={()=>setCurrentPage('home')}><span className="nx-mark"><Server size={17}/></span>NexusHost</button>
 <div className="nx-navlinks">{links.map(([id,label])=><button key={id} className="nx-navlink" aria-current={currentPage===id?'page':undefined} onClick={()=>setCurrentPage(id)}>{label}</button>)}</div>
 <div className="nx-actions">{isAuthenticated&&user?<><button className="nx-navlink" onClick={()=>setCurrentPage('profile')}>{user.name.split(' ')[0]}</button><button className="nx-btn secondary" onClick={()=>{logout();setCurrentPage('home')}}>Sign out</button></>:<><button className="nx-navlink" onClick={()=>setCurrentPage('login')}>Sign in</button><button className="nx-btn" onClick={()=>setCurrentPage('register')}>Get started</button></>}</div>
 </nav></header>
}