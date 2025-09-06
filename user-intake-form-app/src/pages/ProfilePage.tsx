import React, { useEffect, useState } from 'react';

const ProfilePage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [surveys, setSurveys] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            setUsername(payload.username);

            fetch('http://localhost:5000/api/surveys', {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            .then(res => res.json())
            .then(data => {
                setSurveys(data.surveys || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    return (
        <div className="bg-offwhite min-h-screen flex items-center justify-center">
            <div className="bg-card max-w-2xl w-full p-6">
                <h1 className="text-2xl font-bold mb-4">Profile</h1>
                <div className="mb-4">
                    <strong>Username:</strong> {username}
                </div>
                <h2 className="text-xl font-semibold mb-2">Your Surveys</h2>
                {loading ? (
                    <div>Loading...</div>
                ) : surveys.length === 0 ? (
                    <div>No surveys submitted yet.</div>
                ) : (
                    <ul className="space-y-2">
                        {surveys.map((survey, idx) => (
                            <li key={idx} className="border p-2 rounded">
                                <div><strong>Name:</strong> {survey.name}</div>
                                <div><strong>Age:</strong> {survey.age}</div>
                                <div><strong>Gender:</strong> {survey.gender}</div>
                                <div><strong>Health Issues:</strong> {survey.healthIssues}</div>
                                <div><strong>Income:</strong> {survey.income}</div>
                                <div><strong>Expenses:</strong> {survey.expenses}</div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;