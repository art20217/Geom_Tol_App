import { Info } from 'lucide-react';
import { DATA_VERIFIED } from '../data/toleranceTables';

const AppFooter = () => (
    <div className="max-w-4xl mx-auto px-4 mt-8">
        <div className="bg-gray-800/60 rounded-xl border border-gray-700/60 p-4 text-xs text-gray-500 space-y-1.5">
            <div className="flex items-start gap-2">
                <Info size={14} className="shrink-0 mt-0.5" />
                <p>
                    本工具依據表 4-5 ~ 4-13 及 CNS/ISO（ISO 1101）體系提供幾何公差<span className="text-gray-400">參考值</span>與設計說明，
                    實際公差選擇須考量零件功能、量測能力與製造成本，最終設計責任由使用者承擔。
                </p>
            </div>
            {DATA_VERIFIED ? (
                <p className="text-emerald-500/70 pl-6">
                    ✓ 資料已與原始表格逐格校驗（2026-07）。勘誤一筆：表 4-8 IT4 末格原書印為 30，判定為誤植採 20，詳見 DATA_SOURCES.md。
                </p>
            ) : (
                <p className="text-amber-500/80 pl-6">
                    ⚠ 目前資料尚未與原始出處逐格校驗。
                </p>
            )}
        </div>
    </div>
);

export default AppFooter;
