import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import type { ToleranceType } from '../data/toleranceTypes';

interface Props {
    dimension: string;
    onChange: (v: string) => void;
    currentType: ToleranceType;
    isOutOfRange: boolean;
}

const DimensionSection = ({ dimension, onChange, currentType, isOutOfRange }: Props) => {
    const invalid = isOutOfRange || (dimension !== '' && (parseFloat(dimension) < 0 || parseFloat(dimension) > 2500));

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Input Field */}
            <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    被測尺寸 L,D(d),B (mm)
                </label>
                <div className="relative">
                    <input
                        type="number"
                        min="0"
                        max="2500"
                        placeholder="輸入數值 (0~2500)"
                        className={`w-full p-4 bg-gray-700 border rounded-lg text-lg font-mono font-medium outline-none transition-colors text-white placeholder-gray-500 ${invalid
                            ? 'border-red-500/50 focus:border-red-500 bg-red-900/10'
                            : 'border-gray-600 focus:border-indigo-500'
                            }`}
                        value={dimension}
                        onChange={(e) => onChange(e.target.value)}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-mono text-lg font-bold">mm</div>
                </div>

                {invalid && (
                    <div className="text-xs text-red-400 font-bold mt-2 flex items-center gap-1 bg-red-900/20 p-2 rounded border border-red-900/30">
                        <AlertTriangle size={12} />
                        請輸入 0~2500 範圍內的數值
                    </div>
                )}

                <div className="mt-4 pl-4 border-l-4 border-indigo-500 bg-gray-900/40 py-3 pr-3 text-sm text-indigo-200/80 rounded-r italic">
                    輸入被測要素的尺寸，系統會根據下方條件給出<span className="text-yellow-400">建議</span>的公差值。
                </div>
            </div>

            {/* Schematic Preview */}
            <div className="bg-gray-900/50 rounded-lg border border-gray-700/50 p-4">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
                        <Info size={12} /> 被測要素定義
                    </span>
                    <span className="text-xs font-mono text-gray-600">{currentType.id}</span>
                </div>
                <div className="w-full h-32 bg-gray-800/50 rounded border border-gray-700/50 flex items-center justify-center p-2 relative overflow-hidden">
                    <svg viewBox="0 0 200 100" className="w-full h-full text-gray-400 pointer-events-none select-none">
                        <defs>
                            <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto" markerUnits="strokeWidth" className="text-gray-500">
                                <path d="M0,0 L0,6 L9,3 z" fill="currentColor" />
                            </marker>
                        </defs>
                        <g stroke="currentColor">
                            {React.cloneElement(currentType.schematic, { stroke: "currentColor", className: "transition-all duration-300" })}
                        </g>
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default DimensionSection;
