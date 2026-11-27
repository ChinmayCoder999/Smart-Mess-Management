
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Leaf } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
    const { login } = useApp();
    const nav = useNavigate();

    const [e, setE] = useState('');
    const [p, setP] = useState('');
    const [show, setShow] = useState(false);
    const [err, setErr] = useState('');

    const submit = ev => {
        ev.preventDefault();

        if (!e || !p) {
            return setErr('Email and password are required');
        }

        const r = login(e, p);

        if (!r) {
            return setErr('Invalid credentials');
        }

        nav('/' + r);
    };

    return (
        <div className="login-page">

            <form onSubmit={submit} className="login-card">

                {/* Logo and Heading */}
                <div className="login-logo">
                    <Leaf size={42} color="#16A34A" />
                </div>

                <h3>Smart Mess Management</h3>

                <p className="login-subtitle">
                    Manage your meals smartly and reduce food wastage.
                </p>

                {/* Error Message */}
                {err && (
                    <div className="alert alert-danger py-2">
                        {err}
                    </div>
                )}

                {/* Email */}
                <input
                    type="text"
                    className="form-control login-input"
                    placeholder="Email or Student ID"
                    value={e}
                    onChange={x => {
                        setE(x.target.value);
                        setErr('');
                    }}
                />

                {/* Password */}
                <div className="input-group login-password">
                    <input
                        type={show ? 'text' : 'password'}
                        className="form-control"
                        placeholder="Password"
                        value={p}
                        onChange={x => {
                            setP(x.target.value);
                            setErr('');
                        }}
                    />

                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShow(!show)}
                    >
                        {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>

                {/* Remember Me */}
                <div className="text-start mb-3">
                    <label className="small">
                        <input
                            type="checkbox"
                            className="form-check-input me-2"
                        />
                        Remember me
                    </label>
                </div>

                {/* Login Button */}
                <button type="submit" className="login-submit">
                    Login
                </button>

                {/* Demo Credentials */}
                <div className="demo-credentials">

                    <h6>Demo Login Credentials</h6>

                    <p>
                        <strong>Student:</strong>
                        student@college.edu / student123
                    </p>

                    <p>
                        <strong>Canteen:</strong>
                        canteen@college.edu / canteen123
                    </p>

                    <p className="mb-0">
                        <strong>Admin:</strong>
                        admin@college.edu / admin123
                    </p>

                </div>

            </form>

        </div>
    );
}

