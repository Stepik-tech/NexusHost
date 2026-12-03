import {useState} from 'react';
import {Server, Eye, EyeOff} from 'lucide-react';
import {useAuthStore} from '../store/authStore';
interface AuthPageProps{mode:'login'|'register';setCurrentPage:(p:string)=>void}
export default function AuthPage({mode,setCurrentPage}:AuthPageProps){
 const [form,setForm]=useState({name:'',email:'',password:'',company:'',confirm:''});
 const [visible,setVisible]=useState(false),[loading,setLoading]=useState(false),[error,setError]=useState('');
 const {login,register}=useAuthStore();
 const update=(key:keyof typeof form,value:string)=>setForm(f=>({...f,[key]:value}));
 async function submit(e:React.FormEvent){e.preventDefault();setError('');if(form.password.length<6){setError('Use at least six characters.');return}if(mode==='register'&&form.password!==form.confirm){setError('Passwords do not match.');return}setLoading(true);try{const ok=mode==='login'?await login(form.email,form.password):await register(form.name,form.email,form.password,form.company);if(ok)setCurrentPage('dashboard');else setError('Unable to continue.')}catch{setError('Something went wrong. Please try again.')}finally{setLoading(false)}}
 return <div className="nx-auth"><div className="nx-auth-box"><button className="nx-brand" onClick={()=>setCurrentPage('home')}><span className="nx-mark"><Server size={17}/></span>NexusHost</button><h1>{mode==='login'?'Sign in':'Create your account'}</h1><p className="nx-muted" style={{marginBottom:22}}>Preview only. Use example details and a dummy password, not a real account credential.</p><form className="nx-form" onSubmit={submit}>
 {mode==='register'&&<label><span className="nx-label">Full name</span><input className="nx-input" required value={form.name} onChange={e=>update('name',e.target.value)}/></label>}
 <label><span className="nx-label">Email</span><input className="nx-input" type="email" placeholder="name@example.com" required value={form.email} onChange={e=>update('email',e.target.value)}/></label>
 <div><label className="nx-label" htmlFor="password">Password</label><div style={{display:'flex',gap:6}}><input id="password" className="nx-input" type={visible?'text':'password'} required minLength={6} value={form.password} onChange={e=>update('password',e.target.value)}/><button type="button" className="nx-btn secondary" aria-label={visible?'Hide password':'Show password'} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></div>
 {mode==='register'&&<><label><span className="nx-label">Confirm password</span><input className="nx-input" type="password" required value={form.confirm} onChange={e=>update('confirm',e.target.value)}/></label><label><span className="nx-label">Company (optional)</span><input className="nx-input" value={form.company} onChange={e=>update('company',e.target.value)}/></label></>}
 {error&&<p role="alert" style={{color:'#b42318',fontSize:14}}>{error}</p>}
 <button type="submit" className="nx-btn" disabled={loading}>{loading?'Please wait…':mode==='login'?'Sign in':'Create account'}</button>
 </form><p className="nx-muted" style={{marginTop:22}}>{mode==='login'?'New to NexusHost? ':'Already have an account? '}<button className="nx-link" onClick={()=>setCurrentPage(mode==='login'?'register':'login')}>{mode==='login'?'Create account':'Sign in'}</button></p><button className="nx-link" style={{marginTop:20}} onClick={()=>setCurrentPage('home')}>Back to home</button></div></div>
}