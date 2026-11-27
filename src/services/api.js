import axios from 'axios';
// Central Axios config. Point VITE_API_URL at the Flask server later.
export const http=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api'});
http.interceptors.request.use(c=>{const t=localStorage.getItem('token');if(t)c.headers.Authorization=`Bearer ${t}`;return c;});
// Replace each body with the http call in the comment when Flask is ready.
export const authApi={login:async d=>d /* http.post('/auth/login',d) */};
export const studentsApi={list:async()=>[] /* http.get('/students') */};
export const sessionsApi={list:async()=>[] /* http.get('/meal-sessions') */};
export const votesApi={cast:async v=>v /* http.post('/votes',{vote:v}) */};
export const couponsApi={redeem:async t=>t /* http.post('/coupons/redeem',{token:t}) */};
export const announcementsApi={list:async()=>[] /* http.get('/announcements') */};
export const reportsApi={summary:async()=>({}) /* http.get('/reports/summary') */};
