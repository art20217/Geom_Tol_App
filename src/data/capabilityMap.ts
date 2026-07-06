import type { MethodTableKey } from './toleranceTypes';

// ==========================================
// 加工能力資料層
// 出處：表 4-9 ~ 4-13
// ==========================================

export interface MethodOption { id: string; name: string; }
export interface PrecisionOption { id: PrecisionId; name: string; }
export type PrecisionId = 'rough' | 'semi' | 'fine' | 'high';

export const METHODS: MethodOption[] = [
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

export const PRECISION_OPTIONS: PrecisionOption[] = [
    { id: 'rough', name: '粗 (Rough)' },
    { id: 'semi', name: '半精 (Semi-finish)' },
    { id: 'fine', name: '精 (Fine)' },
    { id: 'high', name: '高精密/超精 (High Precision)' },
];

/** [建議 IT 下限, 建議 IT 上限, 典型 IT] */
export type CapabilityTriple = [number, number, number];

export type CapabilityMap = Record<
    MethodTableKey,
    Record<string, Partial<Record<PrecisionId, CapabilityTriple>>>
>;

export const CAPABILITY_MAP: CapabilityMap = {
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
// 細分加工法可達等級參考表（回收自舊 toleranceData.ts）
// 出處：表 4-9 ~ 4-13 細分版；⚠ 同屬待校驗資料
// ==========================================

export type DetailedGrades = Record<string, number[]>;

export const DETAILED_GRADES: Record<MethodTableKey, DetailedGrades> = {
    'form': { // 表 4-9
        '刨(粗)': [8, 9, 10], '刨(細)': [6, 7],
        '插(粗)': [8, 9, 10], '插(細)': [6, 7],
        '銑(粗)': [9, 10, 11], '銑(細)': [7, 8], '銑(精)': [5, 6],
        '車(自動車_粗)': [8, 9, 10, 11], '車(自動車_細)': [6, 7],
        '車(半自動車_粗)': [8, 9, 10, 11], '車(半自動車_細)': [6, 7],
        '車(立搪_粗)': [8, 9, 10], '車(立搪_細)': [6, 7],
        '車(臥搪_粗)': [9, 10], '車(臥搪_細)': [7, 8],
        '車(普車_粗)': [9, 10, 11], '車(普車_細)': [7, 8],
        '拉': [6, 7, 8],
        '磨(平面磨_粗)': [6, 7, 8, 9], '磨(平面磨_細)': [4, 5], '磨(平面磨_精)': [2, 3],
        '磨(外圓磨_粗)': [6, 7], '磨(外圓磨_細)': [4, 5], '磨(外圓磨_精)': [2, 3],
        '磨(內圓磨_粗)': [7, 8, 9], '磨(內圓磨_細)': [5, 6], '磨(內圓磨_精)': [3, 4],
        '刮': [4, 5, 6],
        '研磨(精研磨)': [1, 2, 3], '研磨(超精研磨)': [1],
    },
    'roundness': { // 表 4-12
        '軸(普車_粗)': [6, 7, 8, 9, 10], '軸(普車_細)': [6, 7, 8],
        '軸(半自動車_粗)': [7, 8], '軸(半自動車_細)': [6, 7],
        '軸(自動車_粗)': [6, 7], '軸(自動車_細)': [5, 6],
        '軸(外圓磨_粗)': [6, 7, 8, 9, 10], '軸(外圓磨_細)': [5, 6, 7, 8], '軸(外圓磨_精)': [2, 3, 4, 5],
        '軸(無心磨_粗)': [6, 7, 8, 9, 10], '軸(無心磨_細)': [5, 6, 7, 8], '軸(無心磨_精)': [2, 3, 4, 5],
        '軸(研磨)': [1],
        '孔(鑽)': [7, 8, 9, 10], '孔(搪_粗)': [7, 8, 9, 10], '孔(搪_細)': [6, 7, 8, 9],
        '孔(鉸)': [5, 6, 7, 8, 9], '孔(內圓磨_細)': [4, 5, 6], '孔(內圓磨_精)': [2, 3],
        '孔(全鋼搪)': [4, 5], '孔(研磨)': [2, 3], '孔(絞)': [3, 4],
    },
    'orientation': { // 表 4-10/4-11
        '軸對軸(車_粗)': [10, 11], '軸對軸(車_細)': [7, 8, 9],
        '軸對軸(鑽_粗)': [9, 10], '軸對軸(鑽_細)': [7, 8],
        '軸對軸(搪_粗)': [9, 10], '軸對軸(搪_細)': [7, 8],
        '軸對軸(磨_粗)': [8, 9, 10], '軸對軸(磨_細)': [6, 7],
        '軸對軸(磨孔_粗)': [6, 7], '軸對軸(磨孔_細)': [4, 5],
        '刨(粗)': [8, 9, 10], '刨(細)': [6, 7],
        '插(粗)': [8, 9, 10], '插(細)': [6, 7],
        '車(粗)': [10, 11], '車(細)': [7, 8, 9],
        '鑽(粗)': [9, 10], '鑽(細)': [7, 8],
        '搪(粗)': [10, 11], '搪(細)': [7, 8, 9],
        '銑(粗)': [9, 10], '銑(細)': [7, 8],
        '銼(粗)': [9, 10, 11], '銼(細)': [7, 8],
        '拉(粗)': [7, 8], '拉(細)': [4, 5, 6],
        '磨(粗)': [6, 7, 8], '磨(細)': [4, 5], '磨(精)': [2, 3],
        '刮(粗)': [5, 6, 7], '刮(細)': [3, 4], '刮(精)': [1, 2],
        '研磨': [1, 2, 3],
        '超精研磨': [1, 2],
    },
    'perp_ang': { // 同表 4-10/4-11（垂直度/傾斜度共用方向公差資料）
        '車(粗)': [10, 11], '車(細)': [7, 8, 9],
        '鑽(粗)': [9, 10], '鑽(細)': [7, 8],
        '搪(粗)': [10, 11], '搪(細)': [7, 8, 9],
        '銑(粗)': [9, 10], '銑(細)': [7, 8],
        '刨(粗)': [8, 9, 10], '刨(細)': [6, 7],
        '磨(粗)': [6, 7, 8], '磨(細)': [4, 5], '磨(精)': [2, 3],
        '刮(粗)': [5, 6, 7], '刮(細)': [3, 4], '刮(精)': [1, 2],
        '研磨': [1, 2, 3],
    },
    'runout': { // 表 4-13
        '車(粗)': [8, 9, 10], '車(細)': [6, 7, 8], '車(精)': [6, 7],
        '磨(粗)': [5, 6, 7, 8], '磨(細)': [5, 6, 7], '磨(精)': [1, 2, 3, 4],
        '搪': [5, 6, 7],
        '絞搪': [2, 3],
        '鉸': [6, 7],
        '內圓磨': [4, 5, 6],
        '研磨': [1, 2, 3, 4],
        '刮': [2, 3, 4, 5],
    },
};
