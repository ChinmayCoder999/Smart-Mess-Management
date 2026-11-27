import {createContext,useContext,useEffect,useState} from 'react';
const Ctx=createContext();export const useApp=()=>useContext(Ctx);
const KEY='smm_state_v1';
const init={user:null,open:true,deadline:Date.now()+2*3600e3,buffer:5,vote:null,coupon:null,eligible:500,baseYes:311,baseNo:140,baseRedeemed:120};
export const USERS={
 'student@college.edu':{pw:'student123',role:'student',name:'Aarav Sharma',sid:'CS2021045',info:'B.Tech CSE, 3rd Year'},
 'canteen@college.edu':{pw:'canteen123',role:'canteen',name:'Ramesh Kumar',sid:'STAFF-07',info:'Canteen Staff'},
 'admin@college.edu':{pw:'admin123',role:'admin',name:'Dr. Meena Gupta',sid:'ADM-01',info:'Administrator'}};
export function AppProvider({children}){
 const [s,set]=useState(()=>({...init,...JSON.parse(localStorage.getItem(KEY)||'{}')}));
 const [toasts,setToasts]=useState([]);
 useEffect(()=>localStorage.setItem(KEY,JSON.stringify(s)),[s]);
 const patch=p=>set(x=>({...x,...p}));
 const toast=(msg,type='success')=>{const id=Math.random();setToasts(t=>[...t,{id,msg,type}]);setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3000)};
 const votingOpen=s.open&&Date.now()<s.deadline;
 const login=(email,pw)=>{const u=USERS[email.trim().toLowerCase()];if(!u||u.pw!==pw)return null;const {pw:_,...safe}=u;patch({user:{email,...safe}});return u.role};
 const logout=()=>patch({user:null});
 const vote=v=>{
  if(!votingOpen)return toast('Voting is closed for this meal','danger');
  if(s.coupon?.status==='Redeemed')return toast('Coupon already redeemed; vote locked','danger');
  if(v==='YES'){patch({vote:'YES',coupon:s.coupon||{id:'CPN-'+Date.now().toString(36).toUpperCase(),token:crypto.randomUUID(),status:'Active',meal:'Lunch',date:new Date().toDateString()}});toast('Coupon generated')}
  else{patch({vote:'NO',coupon:null});toast('Response saved: no coupon needed')}};
 const redeem=()=>{patch({coupon:{...s.coupon,status:'Redeemed'}});toast('Coupon redeemed')};
 const yes=s.baseYes+(s.vote==='YES'?1:0),no=s.baseNo+(s.vote==='NO'?1:0);
 const stats={eligible:s.eligible,yes,no,noResp:s.eligible-yes-no,expected:yes,suggested:Math.ceil(yes*(1+s.buffer/100)),
  redeemed:s.baseRedeemed+(s.coupon?.status==='Redeemed'?1:0)};
 stats.remaining=Math.max(0,stats.expected-stats.redeemed);
 return <Ctx.Provider value={{s,patch,toast,login,logout,vote,redeem,votingOpen,stats}}>{children}
  <div className="toasts">{toasts.map(t=><div key={t.id} className={`alert alert-${t.type} shadow-sm py-2`}>{t.msg}</div>)}</div></Ctx.Provider>}
