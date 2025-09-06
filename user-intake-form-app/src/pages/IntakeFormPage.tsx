import React from 'react';
import Form from '../components/Form';

const IntakeFormPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
            <h1 className="text-2xl font-bold mb-4">User Intake Form</h1>
            <p className="mb-6 text-gray-600">Please fill out the following information to help us understand your needs.</p>
            <Form />
        </div>
    );
};

export default IntakeFormPage;