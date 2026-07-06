import { describe, it, expect } from 'vitest';
import { findCapabilityCombo } from './capability';
import { CAPABILITY_MAP } from '../data/capabilityMap';

describe('findCapabilityCombo', () => {
    it('目標 IT 在某組合範圍內時，回傳包含該 IT 的組合（distance 0）', () => {
        // perp_ang: IT8 落在 車削(精) 7-9、銑削(精) 7-9、平面磨(半精) 6-8、鏜孔(精) 6-8
        const combo = findCapabilityCombo('perp_ang', 8)!;
        expect(combo.distance).toBe(0);
        const [min, max] = CAPABILITY_MAP['perp_ang'][combo.methodId][combo.precisionId]!;
        expect(8).toBeGreaterThanOrEqual(min);
        expect(8).toBeLessThanOrEqual(max);
    });

    it('多個組合皆涵蓋時，偏好範圍較窄者', () => {
        // form: IT2 涵蓋於 平面磨(精) 3-5? 否。研光(高) 1-3 寬2 → 應選 lapping/high
        const combo = findCapabilityCombo('form', 2)!;
        expect(combo).toMatchObject({ methodId: 'lapping', precisionId: 'high', distance: 0 });
    });

    it('無組合涵蓋時，回傳距離最近的組合', () => {
        // runout 家族最細為 grinding_cyl fine 2-4；目標 IT1 → 距離 1
        const combo = findCapabilityCombo('runout', 1)!;
        expect(combo.methodId).toBe('grinding_cyl');
        expect(combo.precisionId).toBe('fine');
        expect(combo.distance).toBe(1);
    });

    it('1~12 全等級對所有家族都能回傳組合', () => {
        const families = ['form', 'roundness', 'orientation', 'perp_ang', 'runout'] as const;
        for (const f of families) {
            for (let it = 1; it <= 12; it++) {
                expect(findCapabilityCombo(f, it), `${f} IT${it}`).not.toBeNull();
            }
        }
    });
});
