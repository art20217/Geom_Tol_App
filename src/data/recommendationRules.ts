// ==========================================
// 零件條件與需求 → 幾何公差推薦規則
// 數值一律由校驗後的公差表查得，規則只決定
// 「推薦哪些公差類型 + IT 等級範圍 + 理由」
// ==========================================

export type FunctionalUseId =
    | 'rotating_journal' | 'mating_cyl' | 'sealing_surface' | 'guide_surface'
    | 'flange_face' | 'locating_hole' | 'keyway' | 'general_surface';
export type FitTypeId = 'none' | 'clearance' | 'transition' | 'interference';
export type ProductionId = 'single' | 'small_batch' | 'mass';
export type PrecisionLevelId = 'general' | 'precision' | 'high';

export interface PartConditions {
    functionalUse: FunctionalUseId;
    fitType: FitTypeId;
    interchangeable: boolean;
    production: ProductionId;
    precisionLevel: PrecisionLevelId;
}

export const FUNCTIONAL_USES: { id: FunctionalUseId; name: string; hint: string }[] = [
    { id: 'rotating_journal', name: '旋轉軸頸/軸承位', hint: '支承旋轉的軸段，如軸承安裝位' },
    { id: 'mating_cyl', name: '圓柱配合面', hint: '孔軸配合的圓柱面（襯套、銷、導柱）' },
    { id: 'sealing_surface', name: '密封面', hint: '油封軸位或墊片端面等密封部位' },
    { id: 'guide_surface', name: '導軌/滑動面', hint: '直線運動的導引與滑動接觸面' },
    { id: 'flange_face', name: '法蘭/端面', hint: '螺栓結合端面、止口定位端面' },
    { id: 'locating_hole', name: '定位孔', hint: '治具或組件的定位銷孔' },
    { id: 'keyway', name: '鍵槽/對稱槽', hint: '傳動鍵槽或需對中的槽形' },
    { id: 'general_surface', name: '一般結構面', hint: '無特殊功能要求的加工面' },
];

export const FIT_TYPES: { id: FitTypeId; name: string }[] = [
    { id: 'none', name: '無配合' },
    { id: 'clearance', name: '間隙配合' },
    { id: 'transition', name: '過渡配合' },
    { id: 'interference', name: '緊(過盈)配合' },
];

export const PRODUCTIONS: { id: ProductionId; name: string }[] = [
    { id: 'single', name: '單件' },
    { id: 'small_batch', name: '小批量' },
    { id: 'mass', name: '量產' },
];

export const PRECISION_LEVELS: { id: PrecisionLevelId; name: string }[] = [
    { id: 'general', name: '一般用途' },
    { id: 'precision', name: '精密' },
    { id: 'high', name: '高精密' },
];

/** 基準 IT 範圍以「精密」等級訂定，其他等級由引擎修正 */
export interface BaseRecommendation {
    typeId: string;
    baseIT: [number, number];
    reason: string;
}

export interface UseRule {
    recommendations: BaseRecommendation[];
    keyPoints: string[];
}

export const USE_RULES: Record<FunctionalUseId, UseRule> = {
    rotating_journal: {
        recommendations: [
            { typeId: 'circular_runout', baseIT: [6, 7], reason: '偏轉度直接對應旋轉時的振動與軸承受力，是旋轉軸頸的首要控制項，且以頂尖架持即可量測驗收。' },
            { typeId: 'cylindricity', baseIT: [6, 7], reason: '軸承內圈與軸頸為全面接觸，圓柱度不足會造成局部應力與早期磨損。' },
            { typeId: 'circularity', baseIT: [5, 6], reason: '截面失圓會直接映射到軸承滾道，引起噪音與振動。' },
        ],
        keyPoints: [
            '基準建議取兩端支承軸頸的共同軸線（A-B），與實際旋轉狀態一致。',
            '高轉速（>3000 rpm）或精密主軸場合，考慮改用總偏轉度控制全長。',
            '軸頸公差應與軸承精度等級（如 P0/P6/P5）匹配，勿單邊過嚴。',
        ],
    },
    mating_cyl: {
        recommendations: [
            { typeId: 'cylindricity', baseIT: [6, 7], reason: '配合品質取決於整個圓柱面的形狀，圓柱度確保配合間隙沿全長均勻。' },
            { typeId: 'circularity', baseIT: [6, 7], reason: '截面失圓會使實際配合鬆緊偏離設計值，尤其影響滑動配合的油膜。' },
        ],
        keyPoints: [
            '形狀公差一般取尺寸公差的 1/3 ~ 1/2，遵守包絡原則時可由尺寸公差隱含控制。',
            '長配合面（L/D > 1.5）圓柱度比圓度更關鍵。',
        ],
    },
    sealing_surface: {
        recommendations: [
            { typeId: 'circularity', baseIT: [5, 6], reason: '徑向油封唇口靠均勻接觸壓力密封，軸位失圓會造成局部洩漏與唇口磨損。' },
            { typeId: 'flatness', baseIT: [5, 6], reason: '端面墊片密封依賴接觸面貼合，平面度不足時鎖緊力無法補償波狀變形。' },
        ],
        keyPoints: [
            '徑向密封位選真圓度、端面墊片密封選真平度，依實際密封形式擇一即可。',
            '密封面同時對表面粗糙度敏感（油封位一般 Ra 0.2~0.8），須一併標註。',
            '動態密封位建議同時控制對旋轉軸線的偏轉度。',
        ],
    },
    guide_surface: {
        recommendations: [
            { typeId: 'straightness', baseIT: [5, 6], reason: '導軌的直線度直接決定運動軌跡精度，是滑動導引的核心指標。' },
            { typeId: 'flatness', baseIT: [5, 6], reason: '滑動接觸面的平面度影響接觸剛性與潤滑油膜的均勻性。' },
            { typeId: 'parallelism', baseIT: [6, 7], reason: '雙導軌或導軌對基準面的平行度不足會造成行程卡滯與側向力。' },
        ],
        keyPoints: [
            '長導軌以自準直儀或雷射干涉儀分段量測。',
            '成對導軌除各自形狀公差外，須控制相互平行度。',
            '刮研面可達 IT3~5，磨削面一般 IT4~6。',
        ],
    },
    flange_face: {
        recommendations: [
            { typeId: 'perpendicularity', baseIT: [7, 8], reason: '法蘭端面對軸線不垂直會使鎖緊後產生附加彎矩與密封不均。' },
            { typeId: 'flatness', baseIT: [7, 8], reason: '端面平面度確保螺栓鎖緊力均勻分布與墊片密封可靠。' },
            { typeId: 'circular_runout', baseIT: [7, 8], reason: '旋轉法蘭（聯軸器、剎車盤）的端面偏轉直接造成擺動，以端面偏轉度驗收最直接。' },
        ],
        keyPoints: [
            '端面偏轉度 ≈ 垂直度 + 平面度的綜合效果，旋轉件標端面偏轉度即可，勿重複標註。',
            '基準取配合止口或軸線，與裝配定位方式一致。',
        ],
    },
    locating_hole: {
        recommendations: [
            { typeId: 'perpendicularity', baseIT: [6, 7], reason: '定位孔軸線對基準面不垂直會使定位銷插入後產生角度偏差，誤差隨板厚放大。' },
            { typeId: 'cylindricity', baseIT: [6, 7], reason: '孔的圓柱度確保定位銷接觸均勻、重複定位精度穩定。' },
        ],
        keyPoints: [
            '孔位置的相互關係建議以位置度（本工具表格未涵蓋）搭配理論正確尺寸控制。',
            '鉸孔可達 IT5~7，精密定位建議鉸孔或內圓磨。',
            '垂直度公差值前加 Ø 使公差區間為圓柱，較符合功能。',
        ],
    },
    keyway: {
        recommendations: [
            { typeId: 'symmetry', baseIT: [7, 8], reason: '鍵槽中心面偏離軸中心面會使鍵單邊受力，傳動時產生衝擊與鬆動。' },
            { typeId: 'parallelism', baseIT: [7, 8], reason: '槽側面對軸線的平行度確保鍵沿全長均勻承載。' },
        ],
        keyPoints: [
            '對稱度基準取軸（或孔）的中心軸線。',
            '一般傳動鍵槽對稱度 IT8~9 已足夠，定心要求高時才加嚴。',
            '公差值為全寬區間，勿誤解為單邊偏移量。',
        ],
    },
    general_surface: {
        recommendations: [
            { typeId: 'flatness', baseIT: [8, 10], reason: '一般結構面通常僅需外觀與基本裝配平整度，寬鬆的平面度即可滿足。' },
            { typeId: 'straightness', baseIT: [8, 10], reason: '長條狀結構件以真直度控制彎曲變形即可。' },
        ],
        keyPoints: [
            '無功能需求的面優先靠一般公差（如 ISO 2768）涵蓋，避免逐一標註。',
            '公差每嚴一級成本顯著上升，一般面寧鬆勿嚴。',
        ],
    },
};
