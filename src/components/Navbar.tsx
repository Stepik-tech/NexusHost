import { useAuthStore } from '../store/authStore';
interface NavbarProps { currentPage:string; setCurrentPage:(p:string)=>void }
export default function Navbar({currentPage,setCurrentPage}:NavbarProps){
 const {isAuthenticated,user,logout}=useAuthStore();
 const links=isAuthenticated?[['dashboard','Overview'],['pricing','Plans'],['profile','Account'],['billing','Billing']]:[['home','Cloud hosting'],['pricing','VPS / VDS'],['features','Solutions']];
 return <header className="nx-header"><nav className="nx-shell nx-nav" aria-label="Main navigation">
 <button className="nx-brand" onClick={()=>setCurrentPage('home')}><span className="nh-logo" aria-hidden="true"/>NexusHost</button>
 <div className="nx-navlinks">{links.map(([id,label])=><button key={id} className="nx-navlink" aria-current={currentPage===id?'page':undefined} onClick={()=>setCurrentPage(id)}>{label}</button>)}</div>
 <div className="nx-actions">{isAuthenticated&&user?<><button className="nh-user" onClick={()=>setCurrentPage('profile')}><span>{user.name.slice(0,2).toUpperCase()}</span>{user.name.split(' ')[0]}</button><button className="nx-btn secondary" onClick={()=>{logout();setCurrentPage('home')}}>Sign out</button></>:<><button className="nx-navlink" onClick={()=>setCurrentPage('login')}>Log in</button><button className="nx-btn" onClick={()=>setCurrentPage('register')}>Sign up</button></>}</div>
 </nav></header>
}