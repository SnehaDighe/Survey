import React from 'react';

interface ReviewProps {
    formData: {
        name: string;
        age: string;
        gender: string;
        healthIssues: string;
        income: string;
        expenses: string;
    };
}

const Review: React.FC<ReviewProps> = ({ formData }) => (
    <div className="bg-card p-4">
        <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><strong>Name:</strong> {formData.name}</li>
            <li><strong>Age:</strong> {formData.age}</li>
            <li><strong>Gender:</strong> {formData.gender}</li>
            <li><strong>Health Issues:</strong> {formData.healthIssues}</li>
            <li><strong>Income:</strong> {formData.income}</li>
            <li><strong>Expenses:</strong> {formData.expenses}</li>
        </ul>
    </div>
);

export default Review;