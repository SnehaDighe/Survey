import React, { useState } from 'react';
import Question from './Question';
import SubmitButton from './SubmitButton';
import { useHistory } from 'react-router-dom';

const Form = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        healthIssues: '',
        income: '',
        expenses: ''
    });
    const [loading, setLoading] = useState(false);
    const history = useHistory();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/submit', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData),
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Submission failed');
            }
            const data = await res.json();
            setLoading(false);
            history.push('/review', { formData: data });
        } catch (err: any) {
            setLoading(false);
            alert(err.message || 'Submission failed');
        }
    };

    return (
        <div className="bg-offwhite min-h-screen flex items-center justify-center">
            <form onSubmit={handleSubmit} className="bg-card max-w-lg w-full p-6">
                <h1 className="text-2xl font-bold mb-4">User Intake Form</h1>
                <Question 
                    title="Name" 
                    description="Please enter your full name." 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <Question 
                    title="Age" 
                    description="Please enter your age." 
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleChange}
                />
                <Question 
                    title="Gender" 
                    description="Please select your gender." 
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                />
                <Question 
                    title="Health Issues" 
                    description="Please describe any health issues you have." 
                    name="healthIssues"
                    textarea
                    value={formData.healthIssues}
                    onChange={handleChange}
                />
                <Question 
                    title="Income" 
                    description="Please enter your monthly income." 
                    name="income"
                    type="number"
                    value={formData.income}
                    onChange={handleChange}
                />
                <Question 
                    title="Expenses" 
                    description="Please enter your monthly expenses." 
                    name="expenses"
                    type="number"
                    value={formData.expenses}
                    onChange={handleChange}
                />
                <SubmitButton />
                {loading && <div style={{ color: '#7c3aed', marginTop: '1rem' }}>Submitting...</div>}
            </form>
        </div>
    );
};

export default Form;