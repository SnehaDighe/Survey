import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

const RegisterPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();
            if (data.message) {
                history.push('/login');
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch {
            setError('Registration failed');
        }
    };

    return (
        <div className="bg-offwhite min-h-screen flex items-center justify-center">
            <form onSubmit={handleRegister} className="bg-card max-w-md w-full p-6">
                <h2 className="text-xl font-bold mb-4">Register</h2>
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
                <button type="submit" className="btn" style={{ width: '100%' }}>Register</button>
                {error && <div style={{ color: '#b91c1c', marginTop: '1rem' }}>{error}</div>}
                <div className="mt-2 text-sm">
                    Already have an account? <a href="/login" style={{ color: '#7c3aed' }}>Login</a>
                </div>
            </form>
        </div>
    );
};

export default RegisterPage;