import { METHODS, PRECISION_OPTIONS, CAPABILITY_MAP, PrecisionId } from '../data/capabilityMap';
import type { MethodTableKey } from '../data/toleranceTypes';

export interface CapabilityCombo {
    methodId: string;
    precisionId: PrecisionId;
    /** 目標 IT 與該組合建議範圍的距離；0 = 範圍內 */
    distance: number;
}

/**
 * 依目標 IT 等級反查最合適的加工法 × 精度組合：
 * 優先選建議範圍包含目標 IT 者（範圍較窄者優先），
 * 否則選範圍離目標最近者。找不到任何組合回傳 null。
 */
export function findCapabilityCombo(family: MethodTableKey, it: number): CapabilityCombo | null {
    const familyMap = CAPABILITY_MAP[family];
    if (!familyMap) return null;

    let best: (CapabilityCombo & { width: number }) | null = null;
    for (const m of METHODS) {
        const methodData = familyMap[m.id];
        if (!methodData) continue;
        for (const p of PRECISION_OPTIONS) {
            const triple = methodData[p.id];
            if (!triple) continue;
            const [min, max] = triple;
            const distance = it < min ? min - it : it > max ? it - max : 0;
            const width = max - min;
            if (!best || distance < best.distance || (distance === best.distance && width < best.width)) {
                best = { methodId: m.id, precisionId: p.id, distance, width };
            }
        }
    }
    if (!best) return null;
    return { methodId: best.methodId, precisionId: best.precisionId, distance: best.distance };
}
