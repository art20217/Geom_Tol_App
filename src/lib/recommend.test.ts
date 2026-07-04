import { describe, it, expect } from 'vitest';
import { recommend } from './recommend';
import { PartConditions, USE_RULES, FUNCTIONAL_USES } from '../data/recommendationRules';
import { getToleranceType } from '../data/toleranceTypes';
import { getKnowledge } from '../data/knowledge';
import { lookupTolerance } from './lookup';

const base: PartConditions = {
    functionalUse: 'rotating_journal',
    fitType: 'none',
    interchangeable: false,
    production: 'small_batch',
    precisionLevel: 'precision',
};

describe('recommend', () => {
    it('精密等級直接採用基準 IT 範圍', () => {
        const out = recommend(base, null);
        const runout = out.results.find(r => r.typeId === 'circular_runout')!;
        expect([runout.itMin, runout.itMax]).toEqual([6, 7]);
    });

    it('一般用途放寬 2 級、高精密加嚴 2 級', () => {
        const general = recommend({ ...base, precisionLevel: 'general' }, null);
        expect(general.results[0].itMin).toBe(8);
        const high = recommend({ ...base, precisionLevel: 'high' }, null);
        expect(high.results[0].itMin).toBe(4);
    });

    it('過渡/緊配合加嚴 1 級並附理由', () => {
        const out = recommend({ ...base, fitType: 'interference' }, null);
        const r = out.results[0];
        expect(r.itMin).toBe(5);
        expect(r.reasons.some(s => s.includes('加嚴 1 級'))).toBe(true);
    });

    it('IT 範圍不會低於 1 或高於 12（極端組合下夾住）', () => {
        for (const use of FUNCTIONAL_USES) {
            const strict = recommend({ ...base, functionalUse: use.id, precisionLevel: 'high', fitType: 'interference' }, null);
            const loose = recommend({ ...base, functionalUse: use.id, precisionLevel: 'general' }, null);
            for (const r of [...strict.results, ...loose.results]) {
                expect(r.itMin).toBeGreaterThanOrEqual(1);
                expect(r.itMax).toBeLessThanOrEqual(12);
                expect(r.itMin).toBeLessThanOrEqual(r.itMax);
            }
        }
    });

    it('輸入尺寸時公差值與直接查表一致', () => {
        const out = recommend(base, 50);
        const runout = out.results.find(r => r.typeId === 'circular_runout')!;
        const table = getToleranceType('circular_runout')!.table;
        expect(runout.valueMin).toBe(lookupTolerance(table, 50, runout.itMin));
        expect(runout.valueMax).toBe(lookupTolerance(table, 50, runout.itMax));
    });

    it('未輸入尺寸時公差值為 null', () => {
        const out = recommend(base, null);
        expect(out.results[0].valueMin).toBeNull();
    });

    it('量產與互換性條件會產生對應附註', () => {
        const out = recommend({ ...base, production: 'mass', interchangeable: true }, null);
        expect(out.notes.some(n => n.includes('量產'))).toBe(true);
        expect(out.notes.some(n => n.includes('互換'))).toBe(true);
    });
});

describe('規則資料完整性', () => {
    it('所有規則引用的公差類型與知識庫條目都存在', () => {
        for (const rule of Object.values(USE_RULES)) {
            for (const rec of rule.recommendations) {
                expect(getToleranceType(rec.typeId), rec.typeId).toBeDefined();
                expect(getKnowledge(rec.typeId), rec.typeId).toBeDefined();
                expect(rec.baseIT[0]).toBeLessThanOrEqual(rec.baseIT[1]);
            }
        }
    });
});
