import React from 'react';
import { useLocation } from 'react-router-dom';
import Review from '../components/Review';

const ReviewPage: React.FC = () => {
    const location = useLocation<{ formData?: any }>();
    const formData = location.state?.formData;

    if (!formData) {
        return <div className="bg-offwhite min-h-screen flex items-center justify-center text-purple-700">No data available for review.</div>;
    }

    return (
        <div className="bg-offwhite min-h-screen flex items-center justify-center">
            <div className="bg-card max-w-2xl w-full p-6">
                <h1 className="text-2xl font-bold mb-4">Review Your Submission</h1>
                <Review formData={formData} />
            </div>
        </div>
    );
};

export default ReviewPage;