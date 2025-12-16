import React from 'react';
import { toleranceData } from '../data/toleranceData';

interface ToleranceFormProps {
    type: string;
    sizeStr: string;
    method: string;
    gradeStr: string;
    manualGradeStr: string;
    availableMethods: { value: string; label: string }[];
    availableGrades: number[];

    onTypeChange: (val: string) => void;
    onSizeChange: (val: string) => void;
    onMethodChange: (val: string) => void;
    onGradeChange: (val: string) => void;
    onManualGradeChange: (val: string) => void;
}

export const ToleranceForm: React.FC<ToleranceFormProps> = (props) => {
    const {
        type, sizeStr, method, gradeStr, manualGradeStr,
        availableMethods, availableGrades,
        onTypeChange, onSizeChange, onMethodChange, onGradeChange, onManualGradeChange
    } = props;

    // Generate IT1-IT12 options
    const manualGrades = Array.from({ length: 12 }, (_, i) => i + 1);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Tolerance Type */}
            <div>
                <label htmlFor="toleranceType" className="block text-sm font-medium text-gray-700 mb-1">1. 幾何公差類型</label>
                <select
                    id="toleranceType"
                    className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block"
                    value={type}
                    onChange={(e) => onTypeChange(e.target.value)}
                >
                    <option value="">-- 請選擇公差類型 --</option>
                    {Object.entries(toleranceData.types).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                    ))}
                </select>
            </div>

            {/* 2. Measured Size */}
            <div>
                <label htmlFor="measuredSize" className="block text-sm font-medium text-gray-700 mb-1">2. 被測尺寸 (mm)</label>
                <input
                    type="number"
                    id="measuredSize"
                    min="0"
                    max="2500"
                    placeholder="請輸入數字"
                    className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block"
                    value={sizeStr}
                    onChange={(e) => onSizeChange(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">公差值查詢參數：L、d(D)、B。範圍：0~2500 mm</p>
            </div>

            {/* 3. Recommended Method */}
            <div className="md:col-span-2">
                <label htmlFor="manufacturingMethod" className="block text-sm font-medium text-gray-700 mb-1">3. 推薦加工方式</label>
                <select
                    id="manufacturingMethod"
                    className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block disabled:bg-gray-100 disabled:text-gray-400"
                    value={method}
                    onChange={(e) => onMethodChange(e.target.value)}
                    disabled={!type}
                >
                    <option value="">{type ? '-- 請選擇推薦加工方式 --' : '-- 請先選擇公差類型 --'}</option>
                    {availableMethods.map((m) => (
                        <option key={m.value} value={m.value}>{m.label}</option>
                    ))}
                </select>
            </div>

            {/* 4. Recommended Grade */}
            <div className="grid grid-cols-2 gap-4 md:col-span-2">
                <div>
                    <label htmlFor="toleranceGrade" className="block text-sm font-medium text-gray-700 mb-1">4. 推薦公差等級 (IT)</label>
                    <select
                        id="toleranceGrade"
                        className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block disabled:bg-gray-100 disabled:text-gray-400"
                        value={gradeStr}
                        onChange={(e) => onGradeChange(e.target.value)}
                        disabled={!method}
                    >
                        <option value="">{method ? '-- 請選擇公差等級 --' : '-- 請先選擇推薦加工方式 --'}</option>
                        {availableGrades.map(g => (
                            <option key={g} value={g}>IT{g}</option>
                        ))}
                    </select>
                </div>
                {/* 5. Manual Grade */}
                <div>
                    <label htmlFor="manualGrade" className="block text-sm font-medium text-gray-700 mb-1">5. 自選公差等級 (IT)</label>
                    <select
                        id="manualGrade"
                        className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block"
                        value={manualGradeStr}
                        onChange={(e) => onManualGradeChange(e.target.value)}
                    >
                        <option value="">-- 自由選擇公差等級 --</option>
                        {manualGrades.map(g => (
                            <option key={g} value={g}>IT{g}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};
