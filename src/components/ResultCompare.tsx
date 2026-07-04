import { Scale, ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';

interface Props {
    resultSystem: number | null;
    resultCustom: number | null;
    selectedIT: number;
    customIT: number;
    dimension: string;
    isOutOfRange: boolean;
}

const ResultCompare = ({ resultSystem, resultCustom, selectedIT, customIT, dimension, isOutOfRange }: Props) => {

    const getDiffStatus = () => {
        if (!resultSystem || !resultCustom) return { type: 'neutral', text: '自選值', color: 'bg-white/10 text-slate-300 border-white/20' };
        if (resultCustom === resultSystem) return { type: 'equal', text: '與推薦值一致', color: 'bg-blue-500/20 text-blue-200 border-blue-500/30' };
        if (resultCustom < resultSystem) {
            const diff = Math.round(((resultSystem - resultCustom) / resultSystem) * 100);
            return { type: 'stricter', text: `更嚴格 (${diff}%)`, color: 'bg-red-500/20 text-red-200 border-red-500/30' };
        }
        const diff = Math.round(((resultCustom - resultSystem) / resultSystem) * 100);
        return { type: 'looser', text: `更寬鬆 (+${diff}%)`, color: 'bg-green-500/20 text-green-200 border-green-500/30' };
    };

    const diffStatus = getDiffStatus();
    const emptyText = isOutOfRange || Number(dimension) <= 0 ? "Out of Range" : "No Data";

    return (
        <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden relative border border-gray-700">
            <div className="bg-gray-900/80 p-4 border-b border-gray-700 flex justify-between items-center">
                <h2 className="font-bold flex items-center gap-2 text-emerald-400">
                    <Scale size={20} />
                    查表結果對照
                </h2>
                <span className="text-xs text-gray-500 font-mono">UNIT: MICRON (μm)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">

                {/* System Result */}
                <div className="p-6 space-y-2 relative group bg-gray-800/50">
                    <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs border border-indigo-400/30 text-indigo-300 px-2 py-1 rounded bg-indigo-400/5">推薦值</span>
                    </div>
                    <h3 className="text-indigo-400/70 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                        System (IT {selectedIT})
                    </h3>

                    {resultSystem !== null ? (
                        <div className="flex items-baseline gap-2 mt-4">
                            <span className="text-5xl font-mono font-bold text-indigo-400 tracking-tighter">
                                {resultSystem}
                            </span>
                            <span className="text-lg text-gray-500">μm</span>
                        </div>
                    ) : (
                        <div className="text-xl font-mono text-gray-600 mt-4">{emptyText}</div>
                    )}
                    {resultSystem !== null && (
                        <div className="text-gray-500 text-sm font-mono flex items-center gap-1">
                            <ArrowRight size={12} className="opacity-50" /> {(resultSystem / 1000).toFixed(4)} mm
                        </div>
                    )}
                </div>

                {/* Custom Result */}
                <div className="p-6 space-y-2 relative group bg-gray-900/30">

                    {diffStatus.type !== 'neutral' && diffStatus.type !== 'equal' && (
                        <div className={`absolute bottom-4 right-4 text-xs px-2 py-1 rounded border flex items-center gap-1 transition-colors ${diffStatus.color}`}>
                            {diffStatus.type === 'stricter' ? <AlertTriangle size={10} /> : <CheckCircle size={10} />}
                            {diffStatus.text}
                        </div>
                    )}

                    <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs border border-amber-500/30 text-amber-500 px-2 py-1 rounded bg-amber-500/5">自選值</span>
                    </div>

                    <h3 className="text-amber-500/70 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                        Custom (IT {customIT})
                    </h3>

                    {resultCustom !== null ? (
                        <div className="flex items-baseline gap-2 mt-4">
                            <span className={`text-5xl font-mono font-bold tracking-tighter ${resultCustom !== resultSystem ? 'text-amber-400' : 'text-gray-200'}`}>
                                {resultCustom}
                            </span>
                            <span className="text-lg text-gray-500">μm</span>
                        </div>
                    ) : (
                        <div className="text-xl font-mono text-gray-600 mt-4">{emptyText}</div>
                    )}

                    {resultCustom !== null && (
                        <div className="text-gray-500 text-sm font-mono mt-1 flex items-center gap-1">
                            <ArrowRight size={12} className="opacity-50" /> {(resultCustom / 1000).toFixed(4)} mm
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default ResultCompare;
