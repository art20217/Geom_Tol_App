import { useState, useEffect, useMemo } from 'react';
import { TOLERANCE_TYPES } from '../data/toleranceTypes';
import { METHODS, PRECISION_OPTIONS, CAPABILITY_MAP, PrecisionId } from '../data/capabilityMap';
import { lookupTolerance } from '../lib/lookup';
import { findCapabilityCombo } from '../lib/capability';

/** 直接查表模式的完整狀態與衍生結果 */
export function useToleranceQuery() {
    const [selectedTypeId, setSelectedTypeId] = useState(TOLERANCE_TYPES[0].id);
    const [dimension, setDimension] = useState('');
    const [selectedMethodId, setSelectedMethodId] = useState('');
    const [selectedPrecisionId, setSelectedPrecisionId] = useState<PrecisionId>('fine');
    const [selectedIT, setSelectedIT] = useState(7);
    const [customIT, setCustomIT] = useState(7);

    const currentType = TOLERANCE_TYPES.find(t => t.id === selectedTypeId) ?? TOLERANCE_TYPES[0];

    const currentMethodName = METHODS.find(m => m.id === selectedMethodId)?.name.split(' ')[0] || '-';
    const currentPrecisionName = PRECISION_OPTIONS.find(p => p.id === selectedPrecisionId)?.name.split(' ')[0] || '-';

    const availableMethods = useMemo(() => {
        const mapData = CAPABILITY_MAP[currentType.methodTable];
        if (!mapData) return [];
        return METHODS.filter(m => !!mapData[m.id]);
    }, [currentType]);

    useEffect(() => {
        if (availableMethods.length > 0 && !availableMethods.find(m => m.id === selectedMethodId)) {
            setSelectedMethodId(availableMethods[0].id);
        }
    }, [availableMethods, selectedMethodId]);

    const availablePrecisions = useMemo(() => {
        if (!selectedMethodId) return [];
        const methodData = CAPABILITY_MAP[currentType.methodTable][selectedMethodId];
        if (!methodData) return [];
        return PRECISION_OPTIONS.filter(p => !!methodData[p.id]);
    }, [currentType, selectedMethodId]);

    useEffect(() => {
        if (availablePrecisions.length > 0 && !availablePrecisions.find(p => p.id === selectedPrecisionId)) {
            setSelectedPrecisionId(availablePrecisions[0].id);
        }
    }, [availablePrecisions, selectedPrecisionId]);

    const recommendedRange = useMemo(() => {
        if (!selectedMethodId || !selectedPrecisionId) return null;
        const data = CAPABILITY_MAP[currentType.methodTable]?.[selectedMethodId]?.[selectedPrecisionId];
        if (!data) return null;
        return { min: data[0], max: data[1], typical: data[2] };
    }, [currentType, selectedMethodId, selectedPrecisionId]);

    // 加工條件變更時，僅在目前選擇的 IT 落到建議範圍外才重設為典型值，
    // 保留使用者（或帶入查表）在範圍內的選擇。
    useEffect(() => {
        if (recommendedRange && (selectedIT < recommendedRange.min || selectedIT > recommendedRange.max)) {
            setSelectedIT(recommendedRange.typical);
        }
    }, [recommendedRange, selectedIT]);

    const resultSystem = useMemo(() => {
        const d = parseFloat(dimension);
        if (isNaN(d) || d <= 0) return null;
        return lookupTolerance(currentType.table, d, selectedIT);
    }, [currentType, dimension, selectedIT]);

    const resultCustom = useMemo(() => {
        const d = parseFloat(dimension);
        if (isNaN(d) || d <= 0) return null;
        return lookupTolerance(currentType.table, d, customIT);
    }, [currentType, dimension, customIT]);

    const isOutOfRange = useMemo(() => {
        const d = parseFloat(dimension);
        if (isNaN(d)) return false;
        const max = currentType.table.ranges[currentType.table.ranges.length - 1];
        return d > max;
    }, [dimension, currentType]);

    /**
     * 帶入查表：套用推薦的公差類型 / IT / 尺寸，並自動選擇
     * 建議範圍涵蓋該 IT 的加工法 × 精度組合，讓系統推薦欄與推薦結果對齊。
     */
    const applyRecommendation = (typeId: string, it: number, dim: string) => {
        const type = TOLERANCE_TYPES.find(t => t.id === typeId);
        if (!type) return;
        setSelectedTypeId(typeId);
        setCustomIT(it);
        if (dim !== '') setDimension(dim);
        const combo = findCapabilityCombo(type.methodTable, it);
        if (combo) {
            setSelectedMethodId(combo.methodId);
            setSelectedPrecisionId(combo.precisionId);
        }
        setSelectedIT(it);
    };

    return {
        applyRecommendation,
        selectedTypeId, setSelectedTypeId,
        dimension, setDimension,
        selectedMethodId, setSelectedMethodId,
        selectedPrecisionId, setSelectedPrecisionId,
        selectedIT, setSelectedIT,
        customIT, setCustomIT,
        currentType, currentMethodName, currentPrecisionName,
        availableMethods, availablePrecisions, recommendedRange,
        resultSystem, resultCustom, isOutOfRange,
    };
}
