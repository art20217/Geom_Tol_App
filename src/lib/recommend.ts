import { PartConditions, USE_RULES } from '../data/recommendationRules';
import { getToleranceType } from '../data/toleranceTypes';
import { getKnowledge } from '../data/knowledge';
import { lookupTolerance } from './lookup';

export interface RecommendationResult {
    typeId: string;
    typeName: string;
    icon: string;
    itMin: number;
    itMax: number;
    itTypical: number;
    /** 依使用者輸入尺寸查得的公差值範圍 (μm)；未輸入尺寸或超範圍為 null */
    valueMin: number | null;
    valueMax: number | null;
    /** 推薦理由（含各修正因子的說明） */
    reasons: string[];
    /** 該類型的典型應用（取自知識庫） */
    applications: string[];
}

export interface RecommendationOutput {
    results: RecommendationResult[];
    keyPoints: string[];
    notes: string[];
}

const clampIT = (it: number) => Math.min(12, Math.max(1, it));

/** 依零件條件產生推薦（數值一律查公差表，規則只決定類型與 IT 範圍） */
export function recommend(conditions: PartConditions, dimension: number | null): RecommendationOutput {
    const rule = USE_RULES[conditions.functionalUse];
    const notes: string[] = [];

    // 精度需求修正：基準範圍以「精密」訂定
    let shift = 0;
    if (conditions.precisionLevel === 'general') shift += 2;
    if (conditions.precisionLevel === 'high') shift -= 2;

    // 配合鬆緊修正：過渡/緊配對幾何誤差更敏感
    let fitShift = 0;
    if (conditions.fitType === 'transition' || conditions.fitType === 'interference') {
        fitShift = -1;
    }

    if (conditions.interchangeable) {
        notes.push('要求互換性：建議搭配功能量規或統計製程管制（SPC）驗收，並確認公差與量測系統能力（GRR）匹配。');
    }
    if (conditions.production === 'mass') {
        notes.push('量產件：公差每嚴一級成本顯著上升，建議在功能允許下取推薦範圍的寬鬆端，並以製程能力指數（Cpk ≥ 1.33）確認穩定性。');
    }
    if (conditions.production === 'single') {
        notes.push('單件製作：可依現有機台能力直接取較嚴值，成本影響有限；優先考量量測驗收的可行性。');
    }

    const results: RecommendationResult[] = rule.recommendations.map(rec => {
        const type = getToleranceType(rec.typeId);
        const knowledge = getKnowledge(rec.typeId);
        const reasons = [rec.reason];

        let itMin = clampIT(rec.baseIT[0] + shift + fitShift);
        let itMax = clampIT(rec.baseIT[1] + shift + fitShift);
        if (itMin > itMax) [itMin, itMax] = [itMax, itMin];

        if (shift > 0) reasons.push('精度需求為「一般用途」，自基準（精密）放寬 2 級以降低製造成本。');
        if (shift < 0) reasons.push('精度需求為「高精密」，自基準（精密）加嚴 2 級。');
        if (fitShift < 0) reasons.push(`${conditions.fitType === 'interference' ? '緊(過盈)' : '過渡'}配合對幾何誤差敏感（形狀誤差直接改變實際干涉量），加嚴 1 級。`);

        const itTypical = Math.round((itMin + itMax) / 2);

        let valueMin: number | null = null;
        let valueMax: number | null = null;
        if (type && dimension !== null && dimension > 0) {
            valueMin = lookupTolerance(type.table, dimension, itMin);
            valueMax = lookupTolerance(type.table, dimension, itMax);
        }

        return {
            typeId: rec.typeId,
            typeName: type?.name ?? rec.typeId,
            icon: type?.icon ?? '',
            itMin, itMax, itTypical,
            valueMin, valueMax,
            reasons,
            applications: knowledge?.applications ?? [],
        };
    });

    return { results, keyPoints: rule.keyPoints, notes };
}
