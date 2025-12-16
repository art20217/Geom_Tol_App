import React, { useState, useEffect, useMemo } from 'react';
import { Settings, CheckCircle, AlertTriangle, Database, Sliders, Scale, Wrench, Table, ArrowRight, ChevronDown, Target, Info } from 'lucide-react';

import iconStraightness from '../icons/svg/真直度.svg';
import iconFlatness from '../icons/svg/真平度.svg';
import iconCircularity from '../icons/svg/真圓度.svg';
import iconCylindricity from '../icons/svg/圓柱度.svg';
import iconParallelism from '../icons/svg/平行度.svg';
import iconPerpendicularity from '../icons/svg/垂直度.svg';
import iconAngularity from '../icons/svg/傾斜度.svg';
import iconCircularRunout from '../icons/svg/圓偏轉度.svg';
import iconTotalRunout from '../icons/svg/總偏轉度.svg';
import iconConcentricity from '../icons/svg/同心度.svg';
import iconSymmetry from '../icons/svg/對稱度.svg';

// ==========================================
// 1. 數值資料庫 (Lookup Tables from Images)
// ==========================================

// Table 4-5: 真直度與平面度 (Form)
const TABLE_4_5 = {
    name: "Table 4-5 (Form)",
    ranges: [10, 16, 25, 40, 63, 100, 160, 250, 400, 630, 1000, 1600, 2500],
    values: {
        1: [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3],
        2: [0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6],
        3: [0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12],
        4: [1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20],
        5: [2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30],
        6: [3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50],
        7: [5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80],
        8: [8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120],
        9: [12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200],
        10: [20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300],
        11: [30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500],
        12: [60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000]
    }
};

// Table 4-6: 真圓度與圓柱度 (Roundness)
const TABLE_4_6 = {
    name: "Table 4-6 (Roundness)",
    ranges: [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500],
    values: {
        1: [0.2, 0.2, 0.25, 0.25, 0.3, 0.4, 0.5, 0.6, 1, 1.2, 1.6, 2, 2.5],
        2: [0.3, 0.4, 0.4, 0.5, 0.6, 0.6, 0.8, 1, 1.2, 2, 2.5, 3, 4],
        3: [0.5, 0.6, 0.6, 0.8, 1, 1, 1.2, 1.5, 2, 3, 4, 5, 6],
        4: [0.8, 1, 1, 1.2, 1.5, 1.5, 2, 2.5, 3.5, 4.5, 6, 7, 8],
        5: [1.2, 1.5, 1.5, 2, 2.5, 2.5, 3, 4, 5, 7, 8, 9, 10],
        6: [2, 2.5, 2.5, 3, 4, 4, 5, 6, 8, 10, 12, 13, 15],
        7: [3, 4, 4, 5, 6, 7, 8, 10, 12, 14, 16, 18, 20],
        8: [4, 5, 6, 8, 9, 11, 13, 15, 18, 20, 23, 25, 27],
        9: [6, 8, 9, 11, 13, 16, 19, 22, 25, 29, 32, 36, 40],
        10: [10, 12, 15, 18, 21, 25, 30, 35, 40, 46, 52, 57, 63],
        11: [14, 18, 22, 27, 33, 39, 46, 54, 63, 72, 81, 89, 97],
        12: [25, 30, 36, 43, 52, 62, 74, 87, 100, 115, 130, 140, 155]
    }
};

// Table 4-7: 平行度、垂直度與傾斜度 (Orientation)
const TABLE_4_7 = {
    name: "Table 4-7 (Orientation)",
    ranges: [10, 16, 25, 40, 63, 100, 160, 250, 400, 630, 1000, 1600, 2500],
    values: {
        1: [0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6],
        2: [0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12],
        3: [1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25],
        4: [3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50],
        5: [5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80],
        6: [8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120],
        7: [12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200],
        8: [20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300],
        9: [30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500],
        10: [50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800],
        11: [80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200],
        12: [120, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000]
    }
};

// Table 4-8: 同軸度、對稱度、偏轉度 (Runout)
const TABLE_4_8 = {
    name: "Table 4-8 (Runout)",
    ranges: [1, 3, 6, 10, 18, 30, 50, 120, 250, 500, 800, 1250, 2000],
    values: {
        1: [0.4, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5],
        2: [0.6, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8],
        3: [1, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12],
        4: [1.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 30],
        5: [2.5, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30],
        6: [4, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50],
        7: [6, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80],
        8: [10, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120],
        9: [15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250],
        10: [25, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500],
        11: [40, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800],
        12: [60, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500]
    }
};


// ==========================================
// 2. 邏輯對應 (Maps from Type to Table) + 符號與示意圖
// ==========================================

const TOLERANCE_TYPES = [
    {
        id: 'straightness',
        name: '真直度 (Straightness)',
        table: TABLE_4_5,
        methodTable: 'form',
        icon: iconStraightness,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                {/* Part */}
                <rect x="40" y="30" width="120" height="20" stroke="black" strokeWidth="1.5" />
                {/* Dimension Line L */}
                <line x1="40" y1="60" x2="160" y2="60" stroke="gray" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
                <line x1="40" y1="52" x2="40" y2="65" stroke="gray" strokeWidth="0.5" />
                <line x1="160" y1="52" x2="160" y2="65" stroke="gray" strokeWidth="0.5" />
                <text x="100" y="75" textAnchor="middle" fontSize="10" fill="gray">L</text>
            </g>
        )
    },
    {
        id: 'flatness',
        name: '真平度 (Flatness)',
        table: TABLE_4_5,
        methodTable: 'form',
        icon: iconFlatness,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                {/* Plate */}
                <path d="M30 40 L70 40 L50 60 L10 60 Z" stroke="black" strokeWidth="1.5" />
                <rect x="30" y="40" width="120" height="10" fill="white" stroke="black" />
                {/* Dimension L */}
                <line x1="30" y1="25" x2="150" y2="25" stroke="gray" />
                <line x1="30" y1="38" x2="30" y2="20" stroke="gray" strokeWidth="0.5" />
                <line x1="150" y1="38" x2="150" y2="20" stroke="gray" strokeWidth="0.5" />
                <text x="90" y="18" textAnchor="middle" fontSize="10" fill="gray">L</text>
            </g>
        )
    },
    {
        id: 'circularity',
        name: '真圓度 (Roundness)',
        table: TABLE_4_6,
        methodTable: 'roundness',
        icon: iconCircularity,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <circle cx="100" cy="40" r="25" stroke="black" strokeWidth="1.5" />
                {/* Dimension d(D) */}
                <line x1="100" y1="40" x2="121" y2="55" stroke="gray" />
                <text x="135" y="60" textAnchor="middle" fontSize="10" fill="gray">d(D)</text>
            </g>
        )
    },
    {
        id: 'cylindricity',
        name: '圓柱度 (Cylindricity)',
        table: TABLE_4_6,
        methodTable: 'roundness',
        icon: iconCylindricity,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <rect x="60" y="20" width="80" height="40" stroke="black" strokeWidth="1.5" />
                {/* Dimension d(D) */}
                <line x1="150" y1="20" x2="150" y2="60" stroke="gray" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
                <text x="175" y="45" textAnchor="middle" fontSize="10" fill="gray">d(D)</text>
                {/* Dimension L */}
                <line x1="60" y1="70" x2="140" y2="70" stroke="gray" />
                <text x="100" y="82" textAnchor="middle" fontSize="10" fill="gray">L</text>
            </g>
        )
    },
    {
        id: 'parallelism',
        name: '平行度 (Parallelism)',
        table: TABLE_4_7,
        methodTable: 'orientation',
        icon: iconParallelism,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <rect x="40" y="45" width="120" height="10" stroke="black" strokeWidth="1.5" /> {/* Datum */}
                <rect x="40" y="15" width="120" height="10" stroke="black" strokeWidth="1.5" /> {/* Feature */}
                {/* Dimension L */}
                <line x1="40" y1="70" x2="160" y2="70" stroke="gray" />
                <text x="100" y="82" textAnchor="middle" fontSize="10" fill="gray">L, d(D)</text>
            </g>
        )
    },
    {
        id: 'perpendicularity',
        name: '垂直度 (Perpendicularity)',
        table: TABLE_4_7,
        methodTable: 'perp_ang',
        icon: iconPerpendicularity,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <line x1="20" y1="70" x2="140" y2="70" stroke="black" strokeWidth="2" /> {/* Datum */}
                <rect x="70" y="20" width="20" height="50" stroke="black" strokeWidth="1.5" />
                {/* Dimension L */}
                <line x1="100" y1="20" x2="100" y2="70" stroke="gray" />
                <text x="120" y="45" textAnchor="middle" fontSize="10" fill="gray">L, d(D)</text>
            </g>
        )
    },
    {
        id: 'angularity',
        name: '傾斜度 (Angularity)',
        table: TABLE_4_7,
        methodTable: 'perp_ang',
        icon: iconAngularity,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <line x1="20" y1="70" x2="140" y2="70" stroke="black" strokeWidth="2" /> {/* Datum */}
                <path d="M50 70 L100 20 L120 20 L70 70 Z" stroke="black" strokeWidth="1.5" />
                {/* Dimension L */}
                <line x1="60" y1="75" x2="110" y2="25" stroke="gray" strokeDasharray="2 2" />
                <text x="130" y="45" textAnchor="middle" fontSize="10" fill="gray">L, d(D)</text>
            </g>
        )
    },
    {
        id: 'circular_runout',
        name: '圓偏轉 (Circular Runout)',
        table: TABLE_4_8,
        methodTable: 'runout',
        icon: iconCircularRunout,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                {/* Stepped Shaft */}
                <rect x="30" y="30" width="40" height="30" stroke="black" strokeWidth="1.5" />
                <rect x="70" y="20" width="80" height="50" stroke="black" strokeWidth="1.5" />
                {/* Dimension d(D) */}
                <line x1="160" y1="20" x2="160" y2="70" stroke="gray" />
                <text x="180" y="45" textAnchor="middle" fontSize="10" fill="gray">d(D)</text>
            </g>
        )
    },
    {
        id: 'total_runout',
        name: '總偏轉 (Total Runout)',
        table: TABLE_4_8,
        methodTable: 'runout',
        icon: iconTotalRunout,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <rect x="30" y="30" width="40" height="30" stroke="black" strokeWidth="1.5" />
                <rect x="70" y="20" width="80" height="50" stroke="black" strokeWidth="1.5" />
                {/* Dimension B, L */}
                <line x1="70" y1="80" x2="150" y2="80" stroke="gray" />
                <text x="110" y="92" textAnchor="middle" fontSize="10" fill="gray">B, L</text>
                <line x1="160" y1="20" x2="160" y2="70" stroke="gray" />
                <text x="180" y="45" textAnchor="middle" fontSize="10" fill="gray">d(D)</text>
            </g>
        )
    },
    {
        id: 'concentricity',
        name: '同心度 (Concentricity)',
        table: TABLE_4_8,
        methodTable: 'runout',
        icon: iconConcentricity,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <circle cx="60" cy="45" r="20" stroke="black" strokeWidth="1.5" />
                <circle cx="60" cy="45" r="10" stroke="black" strokeWidth="1.5" strokeDasharray="2 2" />
                <line x1="100" y1="25" x2="100" y2="65" stroke="gray" />
                <text x="120" y="45" textAnchor="middle" fontSize="10" fill="gray">d(D)</text>
            </g>
        )
    },
    {
        id: 'symmetry',
        name: '對稱度 (Symmetry)',
        table: TABLE_4_8,
        methodTable: 'runout',
        icon: iconSymmetry,
        schematic: (
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <rect x="40" y="20" width="100" height="50" stroke="black" strokeWidth="1.5" />
                <line x1="90" y1="10" x2="90" y2="80" stroke="black" strokeDasharray="4 2" />
                <line x1="40" y1="80" x2="140" y2="80" stroke="gray" />
                <text x="90" y="92" textAnchor="middle" fontSize="10" fill="gray">B, L</text>
            </g>
        )
    },
];

// ==========================================
// 3. 加工能力矩陣 (Extracted from Tables 4-9 to 4-13)
// ==========================================

const METHODS = [
    { id: 'turning', name: '車削 (Turning)' },
    { id: 'boring', name: '鏜孔 (Boring)' },
    { id: 'milling', name: '銑削 (Milling)' },
    { id: 'grinding_surface', name: '平面磨 (Surface Grinding)' },
    { id: 'grinding_cyl', name: '外圓磨 (Cylindrical Grinding)' },
    { id: 'grinding_internal', name: '內圓磨 (Internal Grinding)' },
    { id: 'planing', name: '刨/插削 (Planing/Slotting)' },
    { id: 'drilling', name: '鑽孔 (Drilling)' },
    { id: 'reaming', name: '鉸孔 (Reaming)' },
    { id: 'lapping', name: '研光/拋光 (Lapping)' },
    { id: 'honing', name: '珩磨 (Honing)' },
    { id: 'broaching', name: '拉削 (Broaching)' },
];

const PRECISION_OPTIONS = [
    { id: 'rough', name: '粗 (Rough)' },
    { id: 'semi', name: '半精 (Semi-finish)' },
    { id: 'fine', name: '精 (Fine)' },
    { id: 'high', name: '高精密/超精 (High Precision)' },
];

const CAPABILITY_MAP: any = {
    'form': {
        'turning': { 'rough': [9, 11, 10], 'semi': [7, 9, 8], 'fine': [5, 7, 6] },
        'boring': { 'rough': [9, 11, 10], 'semi': [7, 9, 8], 'fine': [5, 7, 6] },
        'milling': { 'rough': [10, 12, 11], 'semi': [8, 10, 9], 'fine': [6, 8, 7] },
        'planing': { 'rough': [10, 12, 11], 'semi': [8, 10, 9], 'fine': [6, 8, 7] },
        'grinding_surface': { 'rough': [8, 10, 9], 'semi': [6, 8, 7], 'fine': [3, 5, 4] },
        'lapping': { 'fine': [3, 5, 4], 'high': [1, 3, 2] },
        'broaching': { 'fine': [6, 8, 7] },
    },
    'roundness': {
        'turning': { 'rough': [9, 10, 10], 'semi': [7, 9, 8], 'fine': [5, 7, 6] },
        'boring': { 'rough': [9, 11, 10], 'semi': [7, 9, 8], 'fine': [5, 7, 6] },
        'grinding_cyl': { 'rough': [6, 9, 8], 'semi': [4, 6, 5], 'fine': [2, 4, 3] },
        'grinding_internal': { 'semi': [6, 8, 7], 'fine': [4, 6, 5] },
        'centerless': { 'rough': [6, 9, 8], 'semi': [4, 6, 5] },
        'drilling': { 'rough': [11, 13, 12] },
        'reaming': { 'fine': [5, 7, 6] },
        'honing': { 'fine': [4, 6, 5], 'high': [2, 4, 3] },
        'lapping': { 'fine': [2, 4, 3], 'high': [1, 2, 1] },
    },
    'orientation': {
        'turning': { 'rough': [10, 12, 11], 'fine': [7, 9, 8] },
        'milling': { 'rough': [10, 12, 11], 'fine': [7, 9, 8] },
        'planing': { 'rough': [10, 12, 11], 'fine': [7, 9, 8] },
        'grinding_surface': { 'rough': [7, 9, 8], 'semi': [5, 7, 6], 'fine': [2, 5, 4] },
        'lapping': { 'fine': [2, 4, 3], 'high': [1, 2, 1] },
        'broaching': { 'fine': [7, 9, 8] },
    },
    'perp_ang': {
        'turning': { 'rough': [10, 11, 10], 'fine': [7, 9, 8] },
        'milling': { 'rough': [10, 12, 11], 'fine': [7, 9, 8] },
        'planing': { 'rough': [10, 12, 11], 'fine': [7, 9, 8] },
        'grinding_surface': { 'semi': [6, 8, 7], 'fine': [4, 6, 5] },
        'boring': { 'fine': [6, 8, 7] },
    },
    'runout': {
        'turning': { 'rough': [10, 12, 11], 'semi': [8, 10, 9], 'fine': [6, 8, 7] },
        'grinding_cyl': { 'rough': [7, 9, 8], 'semi': [5, 7, 6], 'fine': [2, 4, 3] },
        'reaming': { 'fine': [6, 8, 7] },
        'boring': { 'semi': [8, 10, 9], 'fine': [6, 8, 7] },
    }
};


// ==========================================
// 4. 查表與計算工具函數
// ==========================================

const lookupTolerance = (table: any, dim: number, it: number) => {
    if (!table || !table.values[it]) return null;
    let rangeIndex = -1;
    for (let i = 0; i < table.ranges.length; i++) {
        if (dim <= table.ranges[i]) {
            rangeIndex = i;
            break;
        }
    }
    if (rangeIndex === -1 && dim > table.ranges[table.ranges.length - 1]) {
        return null;
    }
    if (rangeIndex === -1) return null;
    return table.values[it][rangeIndex];
};


const App = () => {
    const [selectedTypeId, setSelectedTypeId] = useState(TOLERANCE_TYPES[0].id);
    const [dimension, setDimension] = useState('');
    const [selectedMethodId, setSelectedMethodId] = useState('');
    const [selectedPrecisionId, setSelectedPrecisionId] = useState('fine');
    const [selectedIT, setSelectedIT] = useState(7);
    const [customIT, setCustomIT] = useState(7);

    const currentType = TOLERANCE_TYPES.find(t => t.id === selectedTypeId);

    // Helper names for display
    const currentMethodName = METHODS.find(m => m.id === selectedMethodId)?.name.split(' ')[0] || '-';
    const currentPrecisionName = PRECISION_OPTIONS.find(p => p.id === selectedPrecisionId)?.name.split(' ')[0] || '-';

    const availableMethods = useMemo(() => {
        if (!currentType) return [];
        const mapType = currentType.methodTable;
        const mapData = CAPABILITY_MAP[mapType];
        if (!mapData) return [];
        return METHODS.filter(m => !!mapData[m.id]);
    }, [currentType]);

    useEffect(() => {
        if (availableMethods.length > 0 && !availableMethods.find(m => m.id === selectedMethodId)) {
            setSelectedMethodId(availableMethods[0].id);
        }
    }, [availableMethods, selectedMethodId]);

    const availablePrecisions = useMemo(() => {
        if (!currentType || !selectedMethodId) return [];
        const mapType = currentType.methodTable;
        const methodData = CAPABILITY_MAP[mapType][selectedMethodId];
        if (!methodData) return [];
        return PRECISION_OPTIONS.filter(p => !!methodData[p.id]);
    }, [currentType, selectedMethodId]);

    useEffect(() => {
        if (availablePrecisions.length > 0 && !availablePrecisions.find(p => p.id === selectedPrecisionId)) {
            setSelectedPrecisionId(availablePrecisions[0].id);
        }
    }, [availablePrecisions, selectedPrecisionId]);

    const recommendedRange = useMemo(() => {
        if (!currentType || !selectedMethodId || !selectedPrecisionId) return null;
        const mapType = currentType.methodTable;
        const data = CAPABILITY_MAP[mapType]?.[selectedMethodId]?.[selectedPrecisionId];
        if (!data) return null;
        return { min: data[0], max: data[1], typical: data[2] };
    }, [currentType, selectedMethodId, selectedPrecisionId]);

    useEffect(() => {
        if (recommendedRange) {
            setSelectedIT(recommendedRange.typical);
        }
    }, [recommendedRange]);

    // 查表結果
    const resultSystem = useMemo(() => {
        const d = parseFloat(dimension);
        if (isNaN(d) || d <= 0) return null;
        return lookupTolerance(currentType!.table, d, selectedIT);
    }, [currentType, dimension, selectedIT]);

    const resultCustom = useMemo(() => {
        const d = parseFloat(dimension);
        if (isNaN(d) || d <= 0) return null;
        return lookupTolerance(currentType!.table, d, customIT);
    }, [currentType, dimension, customIT]);

    const isOutOfRange = useMemo(() => {
        const d = parseFloat(dimension);
        if (isNaN(d)) return false;
        const max = currentType!.table.ranges[currentType!.table.ranges.length - 1];
        return d > max;
    }, [dimension, currentType]);

    const getDiffStatus = () => {
        if (!resultSystem || !resultCustom) return { type: 'neutral', text: '自選值', color: 'bg-white/10 text-slate-300 border-white/20' };
        if (resultCustom === resultSystem) return { type: 'equal', text: '與推薦值一致', color: 'bg-blue-500/20 text-blue-200 border-blue-500/30' };
        if (resultCustom < resultSystem) {
            const diff = Math.round(((resultSystem - resultCustom) / resultSystem) * 100);
            return { type: 'stricter', text: `更嚴格 (${diff}%)`, color: 'bg-red-500/20 text-red-200 border-red-500/30' };
        }
        const diff = Math.round(((resultCustom - resultSystem) / resultSystem) * 100);
        return { type: 'looser', text: `更寬鬆 (+${diff}%)`, color: 'bg-green-500/20 text-green-200 border-green-500/30' };
    };

    const diffStatus = getDiffStatus();

    if (!currentType) return null;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans pb-20">

            {/* Header - Floating Card Style */}
            <div className="max-w-4xl mx-auto px-4 pt-6">
                <div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400">
                            <Table size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                                標準公差查表系統
                                <span className="text-xs bg-gray-900 text-gray-400 px-2 py-1 rounded border border-gray-700">V2.0</span>
                            </h1>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <div className="text-xs font-mono text-gray-500 bg-gray-900/50 px-3 py-1.5 rounded border border-gray-800 flex items-center gap-2">
                            <Database size={12} /> TABLES 4-5 ~ 4-13
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 mt-6 grid gap-6">

                {/* Step 1: Config */}
                <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 overflow-hidden">
                    <div className="bg-gray-900/30 px-6 py-3 border-b border-gray-700 flex items-center gap-2">
                        <div className="bg-indigo-500/20 p-1.5 rounded text-indigo-400">
                            <Settings size={16} />
                        </div>
                        <h2 className="font-bold text-gray-200">查詢條件</h2>
                    </div>

                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Left Column: Tolerance Selection & Input */}
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">公差類型</label>
                                <div className="relative">
                                    <select
                                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-sm font-medium focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-white appearance-none"
                                        value={selectedTypeId}
                                        onChange={(e) => setSelectedTypeId(e.target.value)}
                                    >
                                        {TOLERANCE_TYPES.map(t => (
                                            <option key={t.id} value={t.id} className="bg-gray-800">{t.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-3 top-3.5 pointer-events-none text-gray-400">
                                        <ChevronDown size={16} />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                                    被測尺寸 L,D(d),B (mm)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="2500"
                                    placeholder="輸入範圍 0~2500"
                                    className={`w-full p-3 bg-gray-700 border rounded-lg text-sm font-medium outline-none transition-colors text-white placeholder-gray-500 ${isOutOfRange || (dimension !== '' && (parseFloat(dimension) < 0 || parseFloat(dimension) > 2500))
                                        ? 'border-red-500/50 focus:border-red-500 bg-red-900/10'
                                        : 'border-gray-600 focus:border-indigo-500'
                                        }`}
                                    value={dimension}
                                    onChange={(e) => setDimension(e.target.value)}
                                />
                                {(isOutOfRange || (dimension !== '' && (parseFloat(dimension) < 0 || parseFloat(dimension) > 2500))) && (
                                    <div className="text-xs text-red-400 font-bold mt-2 flex items-center gap-1 bg-red-900/20 p-2 rounded border border-red-900/30">
                                        <AlertTriangle size={12} />
                                        請輸入 0~2500 範圍內的數值
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Visual Feedback */}
                        <div className="bg-gray-900/50 rounded-lg border border-gray-700 p-4 flex flex-col items-center justify-center gap-4">
                            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest self-start flex items-center gap-1">
                                <Info size={12} />
                                符號與定義示意
                            </div>

                            <div className="flex items-center justify-center gap-8 w-full h-full">
                                {/* Symbol */}
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-20 h-20 bg-gray-800 rounded-lg shadow-sm border border-gray-700 flex items-center justify-center text-indigo-400 p-4">
                                        <img
                                            src={currentType.icon}
                                            alt={currentType.name}
                                            className="w-full h-full object-contain invert opacity-90"
                                        />
                                    </div>
                                    <span className="text-xs font-medium text-gray-500">公差符號</span>
                                </div>

                                {/* Divider */}
                                <div className="h-12 w-px bg-gray-700"></div>

                                {/* Schematic */}
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-48 h-28 bg-gray-800 rounded-lg shadow-sm border border-gray-700 flex items-center justify-center p-2">
                                        <svg viewBox="0 0 200 100" width="100%" height="100%" className="text-gray-300">
                                            <defs>
                                                <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                                    <path d="M0,0 L0,6 L9,3 z" fill="currentColor" />
                                                </marker>
                                            </defs>
                                            {/* We need to clone the schematic element to inject styles if needed, but for now relying on currentColor inheritance */}
                                            <g className="text-gray-300">
                                                {/* Re-render logic or ensure SVG content uses currentColor for strokes */}
                                                {/* Since the original schematic used fixed colors (black/gray), we might need to override them with CSS or simpler, recreate specific SVGs. 
                               However, to keep it simple, we will use a filter filter invert for quick fix or rely on the previous SVG code. 
                               Disp_Lub_Calc uses dark theme everywhere.
                               Let's use a filter to invert the black lines to white for the schematic if possible, or just wrap it in a light container.
                               Given the user wants "One Series", Dark theme is preferred. 
                               Let's wrap the schematic in a specific container style that makes lines visible.
                           */}
                                                {React.cloneElement(currentType.schematic as React.ReactElement, { stroke: "currentColor" })}
                                            </g>
                                        </svg>
                                    </div>
                                    <span className="text-xs font-medium text-gray-500">被測要素定義</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Step 2: Method & Precision */}
                <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 overflow-hidden">
                    <div className="bg-gray-900/30 px-6 py-3 border-b border-gray-700 flex items-center gap-2">
                        <div className="bg-indigo-500/20 p-1.5 rounded text-indigo-400">
                            <Wrench size={16} />
                        </div>
                        <h2 className="font-bold text-gray-200">加工方法篩選 (影響系統推薦)</h2>
                    </div>
                    <div className="p-6 space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">推薦加工法</label>
                            <div className="flex flex-wrap gap-2">
                                {availableMethods.map(m => (
                                    <button
                                        key={m.id}
                                        onClick={() => setSelectedMethodId(m.id)}
                                        className={`px-3 py-2 rounded-lg text-sm border transition-all font-medium ${selectedMethodId === m.id
                                            ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20'
                                            : 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600 hover:text-white'
                                            }`}
                                    >
                                        {m.name.split(' ')[0]}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">加工精度</label>
                            <div className="flex flex-wrap gap-2">
                                {PRECISION_OPTIONS.map(p => {
                                    const isAvailable = availablePrecisions.find(ap => ap.id === p.id);
                                    return (
                                        <button
                                            key={p.id}
                                            disabled={!isAvailable}
                                            onClick={() => setSelectedPrecisionId(p.id)}
                                            className={`px-4 py-2 rounded-lg text-sm border font-medium transition-all ${!isAvailable
                                                ? 'bg-gray-800/50 text-gray-600 border-gray-800 cursor-not-allowed'
                                                : selectedPrecisionId === p.id
                                                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                                    : 'bg-gray-700 text-gray-300 border-gray-600 hover:border-emerald-500/50 hover:text-emerald-400'
                                                }`}
                                        >
                                            {p.name.split(' ')[0]}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step 3: Dual IT Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Left: System Logic */}
                    <div className="bg-gradient-to-br from-indigo-900/20 to-gray-800 rounded-xl p-6 border border-indigo-500/30 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-indigo-500/20 text-indigo-300 text-xs font-bold px-3 py-1 rounded-bl-lg border-b border-l border-indigo-500/20">
                            SYSTEM
                        </div>
                        <h3 className="text-indigo-300 font-bold flex items-center gap-2 mb-2">
                            <div className="bg-indigo-500/20 p-1.5 rounded-md"><Database size={16} /></div>
                            系統推薦 (Reference)
                        </h3>

                        {/* Show User Selection Here */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-md text-xs font-bold border border-indigo-500/20">
                                <Wrench size={12} />
                                {currentMethodName}
                            </div>
                            <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded-md text-xs font-bold border border-emerald-500/20">
                                <Target size={12} />
                                {currentPrecisionName}
                            </div>
                        </div>

                        <p className="text-sm text-indigo-200/70 mb-4">
                            {recommendedRange ? (
                                <span>建議範圍: <span className="font-mono font-bold bg-indigo-500/20 text-indigo-200 px-1 rounded">IT{recommendedRange.min} - IT{recommendedRange.max}</span></span>
                            ) : "請選擇加工條件"}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                            {[...Array(12).keys()].map(i => i + 1).map(it => {
                                const isRecommended = recommendedRange && it >= recommendedRange.min && it <= recommendedRange.max;
                                const isSelected = selectedIT === it;
                                return (
                                    <button
                                        key={it}
                                        onClick={() => isRecommended && setSelectedIT(it)}
                                        disabled={!isRecommended}
                                        className={`w-10 h-10 rounded-lg font-mono text-sm font-bold flex items-center justify-center transition-all border ${isSelected
                                            ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/30 z-10'
                                            : isRecommended
                                                ? 'bg-gray-700 border-indigo-500/30 text-indigo-300 hover:bg-indigo-900/30 hover:border-indigo-400'
                                                : 'bg-gray-800 border-transparent text-gray-600 cursor-not-allowed opacity-40'
                                            }`}
                                    >
                                        {it}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Manual Override */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-gray-700 text-gray-400 text-xs font-bold px-3 py-1 rounded-bl-lg border-b border-l border-gray-600">
                            MANUAL
                        </div>
                        <h3 className="text-gray-200 font-bold flex items-center gap-2 mb-4">
                            <div className="bg-gray-700 p-1.5 rounded-md text-gray-400"><Sliders size={16} /></div>
                            自選公差 (Custom)
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">強制指定等級 (忽略加工能力)</p>

                        <div className="relative">
                            <select
                                className="w-full p-3 border border-gray-600 rounded-lg text-xl font-mono font-bold text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none bg-gray-700 transition-colors appearance-none cursor-pointer hover:border-gray-500"
                                value={customIT}
                                onChange={(e) => setCustomIT(Number(e.target.value))}
                            >
                                {[...Array(12).keys()].map(i => i + 1).map(num => (
                                    <option key={num} value={num}>IT {num}</option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-4 pointer-events-none text-gray-400">
                                <ChevronDown size={20} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Result Comparison Card */}
                <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden relative border border-gray-700">
                    <div className="bg-gray-900/80 p-4 border-b border-gray-700 flex justify-between items-center">
                        <h2 className="font-bold flex items-center gap-2 text-emerald-400">
                            <Scale size={20} />
                            查表結果對照
                        </h2>
                        <span className="text-xs text-gray-500 font-mono">UNIT: MICRON (μm)</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">

                        {/* System Result */}
                        <div className="p-6 space-y-2 relative group bg-gray-800/50">
                            <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-100 transition-opacity">
                                <span className="text-xs border border-indigo-400/30 text-indigo-300 px-2 py-1 rounded bg-indigo-400/5">推薦值</span>
                            </div>
                            <h3 className="text-indigo-400/70 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                System (IT {selectedIT})
                            </h3>

                            {resultSystem !== null ? (
                                <div className="flex items-baseline gap-2 mt-4">
                                    <span className="text-5xl font-mono font-bold text-indigo-400 tracking-tighter">
                                        {resultSystem}
                                    </span>
                                    <span className="text-lg text-gray-500">μm</span>
                                </div>
                            ) : (
                                <div className="text-xl font-mono text-gray-600 mt-4">
                                    {isOutOfRange || Number(dimension) <= 0 ? "Out of Range" : "No Data"}
                                </div>
                            )}
                            {resultSystem !== null && (
                                <div className="text-gray-500 text-sm font-mono flex items-center gap-1">
                                    <ArrowRight size={12} className="opacity-50" /> {(resultSystem / 1000).toFixed(4)} mm
                                </div>
                            )}
                        </div>

                        {/* Custom Result */}
                        <div className="p-6 space-y-2 relative group bg-gray-900/30">

                            {/* Fixed Position Badge for Diff Status - Moved to Bottom Right */}
                            {diffStatus.type !== 'neutral' && diffStatus.type !== 'equal' && (
                                <div className={`absolute bottom-4 right-4 text-xs px-2 py-1 rounded border flex items-center gap-1 transition-colors ${diffStatus.color}`}>
                                    {diffStatus.type === 'stricter' ? <AlertTriangle size={10} /> : <CheckCircle size={10} />}
                                    {diffStatus.text}
                                </div>
                            )}

                            <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-100 transition-opacity">
                                <span className="text-xs border border-amber-500/30 text-amber-500 px-2 py-1 rounded bg-amber-500/5">自選值</span>
                            </div>

                            <h3 className="text-amber-500/70 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                Custom (IT {customIT})
                            </h3>

                            {resultCustom !== null ? (
                                <div className="flex items-baseline gap-2 mt-4">
                                    <span className={`text-5xl font-mono font-bold tracking-tighter ${resultCustom !== resultSystem ? 'text-amber-400' : 'text-gray-200'}`}>
                                        {resultCustom}
                                    </span>
                                    <span className="text-lg text-gray-500">μm</span>
                                </div>
                            ) : (
                                <div className="text-xl font-mono text-gray-600 mt-4">
                                    {isOutOfRange || Number(dimension) <= 0 ? "Out of Range" : "No Data"}
                                </div>
                            )}

                            {/* Static placeholder to maintain layout consistency if needed, though header space is reserved */}
                            {resultCustom !== null && (
                                <div className="text-gray-500 text-sm font-mono mt-1 flex items-center gap-1">
                                    <ArrowRight size={12} className="opacity-50" /> {(resultCustom / 1000).toFixed(4)} mm
                                </div>
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default App;
