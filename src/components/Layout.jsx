
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Ticket,
    ScanLine,
    LogOut,
    Leaf
} from 'lucide-react';

import { useApp } from '../context/AppContext';

const NAV = {
    student: [
        ['/student', 'Dashboard', LayoutDashboard],
        ['/student/coupons', 'My Coupons', Ticket]
    ],
    canteen: [
        ['/canteen', 'Dashboard', LayoutDashboard],
        ['/canteen/scan', 'Scan Coupons', ScanLine]
    ],
    admin: [
        ['/admin', 'Dashboard', LayoutDashboard]
    ]
};

export default function Layout() {
    const { s, logout } = useApp();
    const nav = useNavigate();
    const u = s.user;

    return (
        <div className="d-flex flex-column min-vh-100">
            <div className="d-flex flex-grow-1">

                <aside className="sidebar py-3">

                    <div className="px-3 mb-3 fw-bold d-flex gap-2 align-items-center" style={{ color: 'var(--dark)' }}>
                        <Leaf color="#16A34A" />
                          Smart Mess
                    </div>

                    {(NAV[u.role] || []).map(([to, l, I]) => (
                        <NavLink key={to} to={to} end>
                            <I size={18} />
                            {l}
                        </NavLink>
                    ))}

                    <a href="#" onClick={e => { e.preventDefault(); logout(); nav('/login'); }}>
                        <LogOut size={18} />
                        Logout
                    </a>

                </aside>

                <main className="flex-grow-1 p-4">

                    <div className="mb-4">
                        <div className="fw-semibold">{u.name}</div>
                        <small className="text-muted">
                            {u.sid} · {u.info}
                        </small>
                    </div>

                    <Outlet />

                </main>

            </div>
        </div>
    );
}

