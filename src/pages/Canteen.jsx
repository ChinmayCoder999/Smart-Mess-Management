import {useRef,useState} from 'react';import {Html5Qrcode} from 'html5-qrcode';import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from 'recharts';import {useApp} from '../context/AppContext';
const Stat=({l,v})=><div className="col-6 col-md-3"><div className="card p-3"><small className="text-muted">{l}</small><div className="fs-3 fw-bold">{v}</div></div></div>;
export function CanteenDash(){const {s,patch,stats:k}=useApp();
 const data=[{n:'Eligible',v:k.eligible},{n:'YES',v:k.yes},{n:'NO',v:k.no},{n:'No resp.',v:k.noResp},{n:'Redeemed',v:k.redeemed}];
 return <div><div className="row g-3 mb-4"><Stat l="Eligible" v={k.eligible}/><Stat l="YES votes" v={k.yes}/><Stat l="NO votes" v={k.no}/><Stat l="No response" v={k.noResp}/>
  <Stat l="Expected meals" v={k.expected}/><Stat l="Redeemed" v={k.redeemed}/><Stat l="Remaining expected" v={k.remaining}/></div>
  <div className="row g-3"><div className="col-md-6"><div className="card p-3"><h6>Expected demand vs actual redemption</h6><ResponsiveContainer height={240}><BarChart data={data}><XAxis dataKey="n"/><YAxis/><Tooltip/><Bar dataKey="v" fill="#16A34A"/></BarChart></ResponsiveContainer></div></div>
  <div className="col-md-6"><div className="card p-3"><h6>Meal preparation</h6><p className="mb-1">Expected demand: <b>{k.expected}</b></p>
  <label className="small">Buffer: {s.buffer}%</label><input type="range" min="0" max="20" value={s.buffer} onChange={e=>patch({buffer:+e.target.value})}/>
  <div className="fs-4 mt-2">Suggested preparation: <b style={{color:'#16A34A'}}>{k.suggested} meals</b></div></div></div></div></div>}
export function Scan(){const {s,redeem,toast}=useApp();const [res,setRes]=useState(null);const [on,setOn]=useState(false);const r=useRef();
 const check=t=>{const c=s.coupon;
  if(c&&t===c.token)setRes({ok:c.status==='Active',msg:c.status==='Active'?'Valid coupon':'Already redeemed',c});
  else if(t==='DEMO-REDEEMED')setRes({ok:false,msg:'Already redeemed'});else setRes({ok:false,msg:'Invalid or expired coupon'})};
 const stop=async()=>{try{await r.current?.stop()}catch{}setOn(false)};
 const start=async()=>{try{r.current=new Html5Qrcode('reader');await r.current.start({facingMode:'environment'},{fps:10,qrbox:220},t=>{check(t);stop()});setOn(true)}catch{toast('Camera unavailable or permission denied. Use simulated scan.','danger')}};
 return <div style={{maxWidth:480}}><div id="reader" className="mb-3"/>
  <div className="d-flex gap-2 flex-wrap mb-3"><button className="btn btn-p" disabled={on} onClick={start}>Start scanner</button><button className="btn btn-outline-secondary" disabled={!on} onClick={stop}>Stop</button>
  <button className="btn btn-outline-success" onClick={()=>check(s.coupon?.token||'NONE')}>Simulate: student coupon</button>
  <button className="btn btn-outline-warning" onClick={()=>check('DEMO-REDEEMED')}>Simulate: redeemed</button><button className="btn btn-outline-danger" onClick={()=>check('BAD')}>Simulate: invalid</button></div>
  {res&&<div className={`alert alert-${res.ok?'success':'danger'}`}><b>{res.msg}</b>{res.c&&<div>Aarav Sharma · CS2021045 · {res.c.meal} · {res.c.date} · {res.c.id}</div>}
  {res.ok&&<button className="btn btn-p mt-2" onClick={()=>{redeem();setRes(null)}}>Confirm redemption</button>}</div>}
  <small className="text-muted">Frontend-simulated validation only; no backend verification.</small></div>}
