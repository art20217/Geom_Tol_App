import React from 'react';

interface ToleranceSymbolProps {
    type: string;
}

export const ToleranceSymbol: React.FC<ToleranceSymbolProps> = ({ type }) => {
    const opacityClass = type ? '' : 'opacity-50';

    // Fallback logic implemented via onError in the img tag
    return (
        <div className="symbol-img-container rounded-lg border border-gray-300 h-40 flex justify-center items-center overflow-hidden bg-gray-100">
            <img
                id="tolerance-image"
                src="uploaded:image_e3bc58.png-ce841f33-f85a-4e86-af5e-20857cae0091"
                alt="同軸度與偏轉度示意圖"
                className={`max-h-full max-w-full object-contain ${opacityClass}`}
                onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://placehold.co/400x160/cbd5e1/475569?text=公差圖面載入失敗';
                }}
            />
        </div>
    );
};
