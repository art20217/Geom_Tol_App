import { describe, it, expect } from 'vitest';
import { lookupTolerance, findRangeIndex } from './lookup';
import { TABLE_4_5, TABLE_4_6, TABLE_4_8 } from '../data/toleranceTables';

describe('findRangeIndex', () => {
    it('邊界值落入該分段（≦ 上限）', () => {
        expect(findRangeIndex(TABLE_4_5, 10)).toBe(0);
        expect(findRangeIndex(TABLE_4_5, 10.01)).toBe(1);
        expect(findRangeIndex(TABLE_4_5, 2500)).toBe(12);
    });
    it('超出最大範圍回傳 -1', () => {
        expect(findRangeIndex(TABLE_4_5, 2500.1)).toBe(-1);
        expect(findRangeIndex(TABLE_4_6, 501)).toBe(-1);
    });
    it('無效輸入回傳 -1', () => {
        expect(findRangeIndex(TABLE_4_5, 0)).toBe(-1);
        expect(findRangeIndex(TABLE_4_5, -5)).toBe(-1);
        expect(findRangeIndex(TABLE_4_5, NaN)).toBe(-1);
    });
});

describe('lookupTolerance', () => {
    it('IT1 與 IT12 極端等級查表正確', () => {
        expect(lookupTolerance(TABLE_4_5, 10, 1)).toBe(0.2);
        expect(lookupTolerance(TABLE_4_5, 2500, 12)).toBe(1000);
    });
    it('中間值查表正確', () => {
        // 表 4-5, dim 100 → 第 6 段 (index 5), IT7 → 15
        expect(lookupTolerance(TABLE_4_5, 100, 7)).toBe(15);
        // 表 4-6, dim 50 → index 5, IT6 → 4
        expect(lookupTolerance(TABLE_4_6, 50, 6)).toBe(4);
    });
    it('不存在的 IT 等級回傳 null', () => {
        expect(lookupTolerance(TABLE_4_5, 100, 0)).toBeNull();
        expect(lookupTolerance(TABLE_4_5, 100, 13)).toBeNull();
    });
    it('尺寸超範圍回傳 null', () => {
        expect(lookupTolerance(TABLE_4_6, 999, 7)).toBeNull();
    });
    it('表 4-8 IT4 末格為勘誤值 20（原書印 30，已確認為誤植，見 DATA_SOURCES.md）', () => {
        expect(lookupTolerance(TABLE_4_8, 2000, 4)).toBe(20);
    });
});
