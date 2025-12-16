import { useState, useMemo } from 'react';
import { toleranceData } from '../data/toleranceData';

export function useToleranceCalc() {
    const [type, setType] = useState('');
    const [sizeStr, setSizeStr] = useState('');
    const [method, setMethod] = useState('');
    const [gradeStr, setGradeStr] = useState('');
    const [manualGradeStr, setManualGradeStr] = useState('');

    // Reset dependents when type changes
    const handleTypeChange = (newType: string) => {
        setType(newType);
        setMethod('');
        // Do not reset size or manual grade necessarily? Original app didn't seem to force reset, but it disabled stuff.
        // It reset method and recommended grade.
        setGradeStr('');
    };

    // Reset grade when method changes
    const handleMethodChange = (newMethod: string) => {
        setMethod(newMethod);
        setGradeStr('');
    };

    // Available Methods
    const availableMethods = useMemo(() => {
        if (!type || !toleranceData.manufacturingGrades[type]) return [];
        const methods = toleranceData.manufacturingGrades[type];
        return Object.entries(methods).map(([name, grades]) => {
            const min = Math.min(...grades);
            const max = Math.max(...grades);
            return {
                value: name,
                label: `${name} [IT${min}~${max}]`,
                rawName: name,
            };
        });
    }, [type]);

    // Available Grades (Recommended)
    const availableGrades = useMemo(() => {
        if (!type || !method) return [];
        const methods = toleranceData.manufacturingGrades[type];
        if (!methods || !methods[method]) return [];
        return methods[method].map(g => g).sort((a, b) => a - b);
    }, [type, method]);

    const calculate = (selectedGradeStr: string) => {
        if (!type || !sizeStr || !selectedGradeStr) return null;

        const size = parseFloat(sizeStr);
        const grade = parseInt(selectedGradeStr);

        if (isNaN(size) || size < 0) return null;

        // Check upper bound for N/A
        if (size > 2500) {
            return { value: 'N/A', message: '被測尺寸超出表格範圍 (>2500 mm)。' };
        }

        const data = toleranceData.toleranceValues[type];
        if (!data) return null;

        const { sizeRanges, values } = data;

        let columnIndex = -1;
        let lowerBound = 0;

        for (let i = 0; i < sizeRanges.length; i++) {
            const upperBound = sizeRanges[i];
            if (size <= upperBound) {
                columnIndex = i;
                break;
            }
            lowerBound = upperBound;
        }

        if (columnIndex === -1) return { value: 'N/A', message: '被測尺寸超出表格範圍 (>2500 mm)。' };

        const rowIndex = grade - 1; // IT1 -> index 0

        if (values[rowIndex] && values[rowIndex][columnIndex] !== undefined) {
            const toleranceMicrons = values[rowIndex][columnIndex];
            const toleranceMm = (toleranceMicrons / 1000).toFixed(4);

            const rangeText = columnIndex === 0
                ? `≤ ${sizeRanges[0]}`
                : `> ${lowerBound} ~ ${sizeRanges[columnIndex]}`;

            return {
                value: toleranceMm,
                message: `根據尺寸範圍 (${rangeText} mm) 和 IT${grade} 等級查得。 (公差值為 ${toleranceMicrons} μm)`,
                grade: grade
            };
        }

        return { value: '0.0000', message: '計算錯誤：無法在數據表中找到對應的值。' };
    };

    const recommendedResult = useMemo(() => calculate(gradeStr), [type, sizeStr, gradeStr]);
    const manualResult = useMemo(() => calculate(manualGradeStr), [type, sizeStr, manualGradeStr]);

    return {
        type,
        sizeStr,
        method,
        gradeStr,
        manualGradeStr,
        setSizeStr,
        setGradeStr,
        setManualGradeStr,
        handleTypeChange,
        handleMethodChange,
        availableMethods,
        availableGrades,
        recommendedResult,
        manualResult
    };
}
