import React from 'react';
import { TABLE_4_5, TABLE_4_6, TABLE_4_7, TABLE_4_8, ToleranceTable } from './toleranceTables';

import iconStraightness from '../../icons/svg/真直度.svg';
import iconFlatness from '../../icons/svg/真平度.svg';
import iconCircularity from '../../icons/svg/真圓度.svg';
import iconCylindricity from '../../icons/svg/圓柱度.svg';
import iconParallelism from '../../icons/svg/平行度.svg';
import iconPerpendicularity from '../../icons/svg/垂直度.svg';
import iconAngularity from '../../icons/svg/傾斜度.svg';
import iconCircularRunout from '../../icons/svg/圓偏轉度.svg';
import iconTotalRunout from '../../icons/svg/總偏轉度.svg';
import iconConcentricity from '../../icons/svg/同心度.svg';
import iconSymmetry from '../../icons/svg/對稱度.svg';

/** 加工能力矩陣分類鍵（對應 capabilityMap.ts） */
export type MethodTableKey = 'form' | 'roundness' | 'orientation' | 'perp_ang' | 'runout';

export interface ToleranceType {
    id: string;
    name: string;
    table: ToleranceTable;
    methodTable: MethodTableKey;
    icon: string;
    schematic: React.ReactElement;
}

export const TOLERANCE_TYPES: ToleranceType[] = [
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
    {
        id: 'circular_runout',
        name: '圓偏轉度 (Circular Runout)',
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
        name: '總偏轉度 (Total Runout)',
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
];

export const getToleranceType = (id: string) => TOLERANCE_TYPES.find(t => t.id === id);
