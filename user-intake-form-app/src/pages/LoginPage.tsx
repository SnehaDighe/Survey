import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

const LoginPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();
            if (data.token) {
                localStorage.setItem('token', data.token);
                history.push('/');
            } else {
                setError(data.error || 'Login failed');
            }
        } catch {
            setError('Login failed');
        }
    };

    return (
        <div className="bg-offwhite min-h-screen flex items-center justify-center">
            <form onSubmit={handleLogin} className="bg-card max-w-md w-full p-6">
                <h2 className="text-xl font-bold mb-4">Login</h2>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button type="submit" className="btn" style={{ width: '100%' }}>Login</button>
                {error && <div style={{ color: '#b91c1c', marginTop: '1rem' }}>{error}</div>}
                <div className="mt-2 text-sm">
                    Don't have an account? <a href="/register" style={{ color: '#7c3aed' }}>Register</a>
                </div>
            </form>
        </div>
    );
};

export default LoginPage;