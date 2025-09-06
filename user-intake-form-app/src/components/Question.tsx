import React from 'react';

interface QuestionProps {
    title: string;
    description: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: string;
    textarea?: boolean;
}

const Question: React.FC<QuestionProps> = ({
    title,
    description,
    name,
    value,
    onChange,
    type = 'text',
    textarea = false,
}) => (
    <div style={{ marginBottom: '1rem' }}>
        <label>{title}</label>
        <div style={{ fontSize: '0.95rem', color: '#6d28d9', marginBottom: '0.5rem' }}>{description}</div>
        {textarea ? (
            <textarea
                name={name}
                value={value}
                onChange={onChange}
                rows={3}
            />
        ) : (
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
            />
        )}
    </div>
);

export default Question;