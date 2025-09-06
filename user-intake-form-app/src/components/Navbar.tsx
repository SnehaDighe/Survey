import React from 'react';
import { useHistory } from 'react-router-dom';

const Navbar: React.FC = () => {
    const history = useHistory();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        history.replace('/login');
    };

    return (
        <nav>
            <div style={{ fontWeight: 700, fontSize: '1.2rem', cursor: 'pointer' }} onClick={() => history.push('/')}>
                Survey App
            </div>
            <div>
                {token ? (
                    <>
                        <button className="btn-alt" onClick={() => history.push('/profile')}>Profile</button>
                        <button className="btn" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <button className="btn-alt" onClick={() => history.push('/login')}>Login</button>
                        <button className="btn" onClick={() => history.push('/register')}>Register</button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;