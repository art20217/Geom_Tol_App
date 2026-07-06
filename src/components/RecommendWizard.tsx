import { useMemo, useState } from 'react';
import { ClipboardList, Sparkles, ArrowRight, Lightbulb, Info, Repeat, Copy, Check } from 'lucide-react';
import {
    FUNCTIONAL_USES, FIT_TYPES, PRODUCTIONS, PRECISION_LEVELS,
    PartConditions, FunctionalUseId, FitTypeId, ProductionId, PrecisionLevelId,
} from '../data/recommendationRules';
import { recommend } from '../lib/recommend';
import { copyText } from '../lib/clipboard';

interface Props {
    /** 帶入直接查表：公差類型、IT 等級、尺寸字串 */
    onApply: (typeId: string, it: number, dimension: string) => void;
}

function ChipGroup<T extends string>({ label, options, value, onChange }: {
    label: string;
    options: { id: T; name: string; hint?: string }[];
    value: T;
    onChange: (id: T) => void;
}) {
    return (
        <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{label}</label>
            <div className="flex flex-wrap gap-2">
                {options.map(o => (
                    <button
                        key={o.id}
                        title={o.hint}
                        onClick={() => onChange(o.id)}
                        className={`px-3 py-2 rounded-lg text-sm border transition-all font-medium ${value === o.id
                            ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20'
                            : 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600 hover:text-white'
                            }`}
                    >
                        {o.name}
                    </button>
                ))}
            </div>
        </div>
    );
}

const RecommendWizard = ({ onApply }: Props) => {
    const [functionalUse, setFunctionalUse] = useState<FunctionalUseId>('rotating_journal');
    const [fitType, setFitType] = useState<FitTypeId>('none');
    const [interchangeable, setInterchangeable] = useState(false);
    const [production, setProduction] = useState<ProductionId>('small_batch');
    const [precisionLevel, setPrecisionLevel] = useState<PrecisionLevelId>('precision');
    const [dimension, setDimension] = useState('');

    const conditions: PartConditions = { functionalUse, fitType, interchangeable, production, precisionLevel };
    const dim = parseFloat(dimension);
    const output = useMemo(
        () => recommend(conditions, isNaN(dim) || dim <= 0 ? null : dim),
        [functionalUse, fitType, interchangeable, production, precisionLevel, dim]
    );

    const useHint = FUNCTIONAL_USES.find(u => u.id === functionalUse)?.hint;
    const [copied, setCopied] = useState(false);

    const buildRecord = () => {
        const useName = FUNCTIONAL_USES.find(u => u.id === functionalUse)?.name ?? '';
        const fitName = FIT_TYPES.find(f => f.id === fitType)?.name ?? '';
        const prodName = PRODUCTIONS.find(p => p.id === production)?.name ?? '';
        const precName = PRECISION_LEVELS.find(p => p.id === precisionLevel)?.name ?? '';
        const dimText = !isNaN(dim) && dim > 0 ? `${dim} mm` : '未輸入';
        const lines: string[] = [];
        lines.push('【幾何公差推薦紀錄】' + new Date().toISOString().slice(0, 10));
        lines.push(`條件：功能用途=${useName}｜配合=${fitName}｜互換性=${interchangeable ? '需要' : '不需'}｜產量=${prodName}｜精度需求=${precName}｜被測尺寸=${dimText}`);
        lines.push('推薦公差：');
        output.results.forEach((r, i) => {
            const um = r.valueMin !== null && r.valueMax !== null
                ? `＝${r.valueMin === r.valueMax ? r.valueMin : `${r.valueMin}~${r.valueMax}`} μm`
                : '';
            lines.push(`${i + 1}. ${r.typeName}：IT${r.itMin}${r.itMax !== r.itMin ? `~IT${r.itMax}` : ''} ${um}`);
            r.reasons.forEach(reason => lines.push(`   - ${reason}`));
        });
        if (output.keyPoints.length) {
            lines.push('設計要點：');
            output.keyPoints.forEach(kp => lines.push(`- ${kp}`));
        }
        if (output.notes.length) {
            lines.push('附註：');
            output.notes.forEach(n => lines.push(`- ${n}`));
        }
        lines.push('（資料依據：表 4-5~4-13，CNS/ISO 體系；參考值，設計責任由使用者承擔）');
        return lines.join('\n');
    };

    const handleCopy = async () => {
        if (await copyText(buildRecord())) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="grid gap-6">

            {/* 條件選單 */}
            <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 overflow-hidden">
                <div className="bg-gray-900/30 px-6 py-3 border-b border-gray-700 flex items-center gap-2">
                    <div className="bg-indigo-500/20 p-1.5 rounded text-indigo-400">
                        <ClipboardList size={16} />
                    </div>
                    <h2 className="font-bold text-gray-200">零件條件與需求</h2>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <ChipGroup label="功能用途" options={FUNCTIONAL_USES} value={functionalUse} onChange={setFunctionalUse} />
                        {useHint && (
                            <p className="mt-2 text-xs text-gray-500 flex items-center gap-1.5">
                                <Info size={12} /> {useHint}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ChipGroup label="配合/裝配關係" options={FIT_TYPES} value={fitType} onChange={setFitType} />
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">互換性需求</label>
                            <button
                                onClick={() => setInterchangeable(v => !v)}
                                className={`px-3 py-2 rounded-lg text-sm border transition-all font-medium flex items-center gap-2 ${interchangeable
                                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                    : 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600 hover:text-white'
                                    }`}
                            >
                                <Repeat size={14} />
                                {interchangeable ? '需要互換性' : '不需互換性'}
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ChipGroup label="加工與產量" options={PRODUCTIONS} value={production} onChange={setProduction} />
                        <ChipGroup label="精度需求等級" options={PRECISION_LEVELS} value={precisionLevel} onChange={setPrecisionLevel} />
                    </div>

                    <div className="max-w-sm">
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                            被測尺寸 (mm)（選填，輸入後顯示具體公差值）
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                min="0"
                                placeholder="例：50"
                                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg font-mono font-medium outline-none transition-colors text-white placeholder-gray-500 focus:border-indigo-500"
                                value={dimension}
                                onChange={(e) => setDimension(e.target.value)}
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-mono font-bold">mm</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 推薦結果 */}
            <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 overflow-hidden">
                <div className="bg-gray-900/80 p-4 border-b border-gray-700 flex justify-between items-center">
                    <h2 className="font-bold flex items-center gap-2 text-emerald-400">
                        <Sparkles size={20} />
                        推薦公差
                    </h2>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-500 font-mono hidden sm:inline">依規則查表，非 AI 生成</span>
                        <button
                            onClick={handleCopy}
                            className={`px-3 py-1.5 rounded-lg text-xs border font-bold transition-all flex items-center gap-1.5 ${copied
                                ? 'bg-emerald-600 text-white border-emerald-500'
                                : 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600 hover:text-white'
                                }`}
                        >
                            {copied ? <Check size={13} /> : <Copy size={13} />}
                            {copied ? '已複製' : '複製紀錄'}
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-4">
                    {output.results.map(r => (
                        <div key={r.typeId} className="bg-gray-900/40 rounded-xl border border-gray-700/60 p-5">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-800 rounded-lg border border-gray-700 flex items-center justify-center p-1.5">
                                        <img src={r.icon} alt={r.typeName} className="w-full h-full object-contain invert opacity-90" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-100">{r.typeName.split(' (')[0]}</div>
                                        <div className="text-xs text-gray-500">{r.typeName.match(/\((.+)\)/)?.[1]}</div>
                                    </div>
                                    <span className="font-mono text-sm font-bold bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-md border border-indigo-500/30">
                                        IT{r.itMin}{r.itMax !== r.itMin ? ` ~ IT${r.itMax}` : ''}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    {r.valueMin !== null && r.valueMax !== null && (
                                        <span className="font-mono text-lg font-bold text-emerald-400">
                                            {r.valueMin === r.valueMax ? r.valueMin : `${r.valueMin} ~ ${r.valueMax}`} μm
                                        </span>
                                    )}
                                    <button
                                        onClick={() => onApply(r.typeId, r.itTypical, dimension)}
                                        className="px-3 py-2 rounded-lg text-sm border font-medium transition-all bg-gray-700 text-gray-200 border-gray-600 hover:bg-indigo-600 hover:border-indigo-500 hover:text-white flex items-center gap-1.5"
                                    >
                                        帶入查表 <ArrowRight size={14} />
                                    </button>
                                </div>
                            </div>

                            <ul className="mt-4 space-y-1.5">
                                {r.reasons.map((reason, i) => (
                                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                                        <span className="text-indigo-500 mt-1 shrink-0">▸</span>
                                        <span>{reason}</span>
                                    </li>
                                ))}
                            </ul>

                            {r.applications.length > 0 && (
                                <p className="mt-3 text-xs text-gray-500">
                                    <span className="text-gray-400 font-bold">典型應用：</span>
                                    {r.applications.join('、')}
                                </p>
                            )}
                        </div>
                    ))}

                    {/* 設計要點 */}
                    {output.keyPoints.length > 0 && (
                        <div className="bg-sky-900/10 rounded-xl border border-sky-800/30 p-5">
                            <h3 className="text-sky-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-3">
                                <Lightbulb size={13} /> 此情境的設計要點
                            </h3>
                            <ul className="space-y-1.5">
                                {output.keyPoints.map((kp, i) => (
                                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                                        <span className="text-sky-600 mt-1 shrink-0">•</span>
                                        <span>{kp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* 產量/互換性附註 */}
                    {output.notes.length > 0 && (
                        <div className="space-y-2">
                            {output.notes.map((n, i) => (
                                <p key={i} className="text-xs text-amber-400/80 bg-amber-900/10 border border-amber-800/30 rounded-lg px-3 py-2">
                                    {n}
                                </p>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecommendWizard;
