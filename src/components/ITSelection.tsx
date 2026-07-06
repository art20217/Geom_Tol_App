import { Database, Sliders, Wrench, Target, ChevronDown } from 'lucide-react';

export interface RecommendedRange { min: number; max: number; typical: number; }

interface Props {
    recommendedRange: RecommendedRange | null;
    selectedIT: number;
    onSelectIT: (it: number) => void;
    customIT: number;
    onCustomIT: (it: number) => void;
    methodName: string;
    precisionName: string;
}

const ITSelection = ({
    recommendedRange, selectedIT, onSelectIT, customIT, onCustomIT, methodName, precisionName,
}: Props) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left: System Logic */}
        <div className="bg-gradient-to-br from-indigo-900/20 to-gray-800 rounded-xl p-6 border border-indigo-500/30 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-indigo-500/20 text-indigo-300 text-xs font-bold px-3 py-1 rounded-bl-lg border-b border-l border-indigo-500/20">
                SYSTEM
            </div>
            <h3 className="text-indigo-300 font-bold flex items-center gap-2 mb-2">
                <div className="bg-indigo-500/20 p-1.5 rounded-md"><Database size={16} /></div>
                系統推薦 (Reference)
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
                <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-md text-xs font-bold border border-indigo-500/20">
                    <Wrench size={12} />
                    {methodName}
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded-md text-xs font-bold border border-emerald-500/20">
                    <Target size={12} />
                    {precisionName}
                </div>
            </div>

            <p className="text-sm text-indigo-200/70 mb-4">
                {recommendedRange ? (
                    <span>建議範圍: <span className="font-mono font-bold bg-indigo-500/20 text-indigo-200 px-1 rounded">IT{recommendedRange.min} - IT{recommendedRange.max}</span></span>
                ) : "請選擇加工條件"}
            </p>

            <div className="flex flex-wrap gap-1.5">
                {[...Array(12).keys()].map(i => i + 1).map(it => {
                    const isRecommended = recommendedRange && it >= recommendedRange.min && it <= recommendedRange.max;
                    const isSelected = selectedIT === it;
                    return (
                        <button
                            key={it}
                            onClick={() => isRecommended && onSelectIT(it)}
                            disabled={!isRecommended}
                            className={`w-10 h-10 rounded-lg font-mono text-sm font-bold flex items-center justify-center transition-all border ${isSelected
                                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/30 z-10'
                                : isRecommended
                                    ? 'bg-gray-700 border-indigo-500/30 text-indigo-300 hover:bg-indigo-900/30 hover:border-indigo-400'
                                    : 'bg-gray-800 border-transparent text-gray-600 cursor-not-allowed opacity-40'
                                }`}
                        >
                            {it}
                        </button>
                    );
                })}
            </div>
        </div>

        {/* Right: Manual Override */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gray-700 text-gray-400 text-xs font-bold px-3 py-1 rounded-bl-lg border-b border-l border-gray-600">
                MANUAL
            </div>
            <h3 className="text-gray-200 font-bold flex items-center gap-2 mb-4">
                <div className="bg-gray-700 p-1.5 rounded-md text-gray-400"><Sliders size={16} /></div>
                自選公差 (Custom)
            </h3>
            <p className="text-sm text-gray-500 mb-4">強制指定等級 (忽略加工能力)</p>

            <div className="relative">
                <select
                    className="w-full p-3 border border-gray-600 rounded-lg text-xl font-mono font-bold text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none bg-gray-700 transition-colors appearance-none cursor-pointer hover:border-gray-500"
                    value={customIT}
                    onChange={(e) => onCustomIT(Number(e.target.value))}
                >
                    {[...Array(12).keys()].map(i => i + 1).map(num => (
                        <option key={num} value={num}>IT {num}</option>
                    ))}
                </select>
                <div className="absolute right-4 top-4 pointer-events-none text-gray-400">
                    <ChevronDown size={20} />
                </div>
            </div>
        </div>
    </div>
);

export default ITSelection;
