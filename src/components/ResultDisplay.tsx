import React from 'react';

interface Result {
    value: string;
    message: string;
    grade?: number;
}

interface ResultDisplayProps {
    title: string;
    result: Result | null;
    color: 'blue' | 'purple';
    defaultMessage: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ title, result, color, defaultMessage }) => {
    const bgColor = color === 'blue' ? 'bg-blue-50' : 'bg-purple-50';
    const borderColor = color === 'blue' ? 'border-blue-200' : 'border-purple-200';
    const textColor = color === 'blue' ? 'text-blue-600' : 'text-purple-600';

    // Derived values
    const displayValue = result ? result.value : '0.0000';
    // If we have a result, use its message, else use default.
    // Also handle replacing "和 IT" logic from legacy app if needed, currently useToleranceCalc returns full message.
    let displayMessage = result ? result.message : defaultMessage;

    if (color === 'purple' && result && result.message.includes('和 IT')) {
        displayMessage = result.message.replace('和 IT', '自選 IT');
    }

    return (
        <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-3 text-center">{title}</h2>
            <div className={`p-4 ${bgColor} border-2 ${borderColor} rounded-lg text-center`}>
                <p className={`text-3xl font-extrabold ${textColor}`}>
                    <span>{displayValue}</span>
                    <span className="text-xl ml-1">mm</span>
                </p>
                <p className="text-sm text-gray-600 mt-1">{displayMessage}</p>
            </div>
        </div>
    );
};
