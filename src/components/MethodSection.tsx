import { useState } from 'react';
import { Wrench, ChevronDown, ChevronUp, Table2 } from 'lucide-react';
import { PRECISION_OPTIONS, DETAILED_GRADES, MethodOption, PrecisionOption, PrecisionId } from '../data/capabilityMap';
import type { MethodTableKey } from '../data/toleranceTypes';

interface Props {
    methodTable: MethodTableKey;
    availableMethods: MethodOption[];
    selectedMethodId: string;
    onSelectMethod: (id: string) => void;
    availablePrecisions: PrecisionOption[];
    selectedPrecisionId: PrecisionId;
    onSelectPrecision: (id: PrecisionId) => void;
}

const MethodSection = ({
    methodTable, availableMethods, selectedMethodId, onSelectMethod,
    availablePrecisions, selectedPrecisionId, onSelectPrecision,
}: Props) => {
    const [showDetail, setShowDetail] = useState(false);
    const detailGrades = DETAILED_GRADES[methodTable];

    return (
        <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 overflow-hidden">
            <div className="bg-gray-900/30 px-6 py-3 border-b border-gray-700 flex items-center gap-2">
                <div className="bg-indigo-500/20 p-1.5 rounded text-indigo-400">
                    <Wrench size={16} />
                </div>
                <h2 className="font-bold text-gray-200">加工方法篩選 (影響系統推薦)</h2>
            </div>
            <div className="p-6 space-y-6">
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">推薦加工法</label>
                    <div className="flex flex-wrap gap-2">
                        {availableMethods.map(m => (
                            <button
                                key={m.id}
                                onClick={() => onSelectMethod(m.id)}
                                className={`px-3 py-2 rounded-lg text-sm border transition-all font-medium ${selectedMethodId === m.id
                                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20'
                                    : 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600 hover:text-white'
                                    }`}
                            >
                                {m.name.split(' ')[0]}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">加工精度</label>
                    <div className="flex flex-wrap gap-2">
                        {PRECISION_OPTIONS.map(p => {
                            const isAvailable = availablePrecisions.find(ap => ap.id === p.id);
                            return (
                                <button
                                    key={p.id}
                                    disabled={!isAvailable}
                                    onClick={() => onSelectPrecision(p.id)}
                                    className={`px-4 py-2 rounded-lg text-sm border font-medium transition-all ${!isAvailable
                                        ? 'bg-gray-800/50 text-gray-600 border-gray-800 cursor-not-allowed'
                                        : selectedPrecisionId === p.id
                                            ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                            : 'bg-gray-700 text-gray-300 border-gray-600 hover:border-emerald-500/50 hover:text-emerald-400'
                                        }`}
                                >
                                    {p.name.split(' ')[0]}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 細分加工法參考表 (表 4-9 ~ 4-13) */}
                <div className="border-t border-gray-700/60 pt-4">
                    <button
                        onClick={() => setShowDetail(v => !v)}
                        className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-indigo-300 transition-colors"
                    >
                        <Table2 size={14} />
                        細分加工法可達等級參考表
                        {showDetail ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                    {showDetail && (
                        <div className="mt-3 max-h-64 overflow-y-auto rounded-lg border border-gray-700/60">
                            <table className="w-full text-xs">
                                <thead className="sticky top-0 bg-gray-900 text-gray-400">
                                    <tr>
                                        <th className="text-left px-3 py-2 font-bold">加工法</th>
                                        <th className="text-left px-3 py-2 font-bold">可達 IT 等級</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700/40">
                                    {Object.entries(detailGrades).map(([method, grades]) => (
                                        <tr key={method} className="bg-gray-800/40 hover:bg-gray-700/40">
                                            <td className="px-3 py-1.5 text-gray-300">{method}</td>
                                            <td className="px-3 py-1.5 font-mono text-indigo-300">
                                                IT{grades[0]}{grades.length > 1 ? ` ~ IT${grades[grades.length - 1]}` : ''}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MethodSection;
