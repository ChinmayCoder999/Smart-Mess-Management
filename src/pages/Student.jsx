import {useEffect,useState} from 'react';import {QRCodeSVG} from 'qrcode.react';import {useApp} from '../context/AppContext';
const useCountdown=t=>{const [n,setN]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>setN(Date.now()),1000);return()=>clearInterval(i)},[]);const d=Math.max(0,t-n);const f=x=>String(x).padStart(2,'0');return `${f(Math.floor(d/3600e3))}:${f(Math.floor(d/60e3)%60)}:${f(Math.floor(d/1e3)%60)}`};
export function StudentDash(){const {s,vote,votingOpen}=useApp();const cd=useCountdown(s.deadline);
 const eff=s.vote||(!votingOpen?'NO':null);
 return <div style={{maxWidth:560}}><div className="card p-4"><h4>Will you have lunch today?</h4>
  <div className="text-muted mb-3">{new Date().toDateString()} · Deadline in <b>{votingOpen?cd:'closed'}</b></div>
  <div className="d-flex gap-3 mb-3"><button disabled={!votingOpen} onClick={()=>vote('YES')} className={`btn flex-fill ${s.vote==='YES'?'btn-p':'btn-outline-success'}`}>YES</button>
  <button disabled={!votingOpen} onClick={()=>vote('NO')} className={`btn flex-fill ${s.vote==='NO'?'btn-danger':'btn-outline-danger'}`}>NO</button></div>
  {eff==='YES'&&<div className="alert alert-success mb-0">Confirmed. Your coupon is under My Coupons.</div>}
  {eff==='NO'&&<div className="alert alert-secondary mb-0">{s.vote?'No coupon required.':'No response by deadline: treated as NO.'}</div>}
  {!eff&&<div className="alert alert-warning mb-0">Vote before the deadline. You can change it until then.</div>}</div></div>}
export function Coupons(){const {s}=useApp();const c=s.coupon;
 if(!c)return <div className="card p-4 text-muted">No active coupon. Vote YES on the dashboard to get one.</div>;
 return <div><div className="ticket text-center"><h5>Mess Meal Coupon</h5><div className="my-3"><QRCodeSVG value={c.token} size={170}/></div>
  <div><b>{s.user.name}</b> · {s.user.sid}</div><div>{c.meal} · {c.date}</div><div className="small text-muted">{c.id}</div>
  <span className={`badge mt-2 ${c.status==='Active'?'bg-success':'bg-secondary'}`}>{c.status}</span><div className="small text-muted mt-1">Valid for this meal session only</div></div>
  <button className="btn btn-outline-success mt-3 noprint" onClick={()=>window.print()}>Print / Save PDF</button></div>}
