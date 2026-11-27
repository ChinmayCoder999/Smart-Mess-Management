import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';

import Layout from './components/Layout';
import Header from './components/Header';
import Footer from './components/Footer';

import Login from './pages/Login';
import { StudentDash, Coupons } from './pages/Student';
import { CanteenDash, Scan } from './pages/Canteen';
import AdminDash from './pages/Admin';
import './App.css'

const Guard = ({ role }) => {
    const { s } = useApp();

    return s.user?.role === role
        ? <Layout />
        : <Navigate to="/login" />;
};
export default function App() {
    const { s } = useApp();

    return (
        <div className="d-flex flex-column min-vh-100">
            < Header />
            <div className="flex-grow-1">
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route path="/student" element={<Guard role="student" />}>
                        <Route index element={<StudentDash />} />
                        <Route path="coupons" element={<Coupons />} />
                    </Route>

                    <Route path="/canteen" element={<Guard role="canteen" />}>
                        <Route index element={<CanteenDash />} />
                        <Route path="scan" element={<Scan />} />
                    </Route>

                    <Route path="/admin" element={<Guard role="admin" />}>
                        <Route index element={<AdminDash />} />
                    </Route>

                    <Route
                        path="*"
                        element={
                            <Navigate to={s.user ? `/${s.user.role}` : '/login'} />
                        }
                    />
                </Routes>
            </div>
            < Footer />
        </div>
    );
}