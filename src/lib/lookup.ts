import type { ToleranceTable } from '../data/toleranceTables';

/** 找出尺寸落入的分段索引；超出最大範圍或無效回傳 -1 */
export function findRangeIndex(table: ToleranceTable, dim: number): number {
    if (!isFinite(dim) || dim <= 0) return -1;
    for (let i = 0; i < table.ranges.length; i++) {
        if (dim <= table.ranges[i]) return i;
    }
    return -1;
}

/** 查表：回傳公差值 (μm)，尺寸超範圍或等級不存在回傳 null */
export function lookupTolerance(table: ToleranceTable, dim: number, it: number): number | null {
    const row = table.values[it];
    if (!row) return null;
    const idx = findRangeIndex(table, dim);
    if (idx === -1) return null;
    return row[idx];
}
