import { TOLERANCE_TYPES } from '../data/toleranceTypes';

interface Props {
    selectedTypeId: string;
    onSelect: (id: string) => void;
}

const TypeSelector = ({ selectedTypeId, onSelect }: Props) => (
    <div>
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">公差類型 (Tolerance Type)</label>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {TOLERANCE_TYPES.map(t => {
                const isSelected = selectedTypeId === t.id;
                return (
                    <button
                        key={t.id}
                        onClick={() => onSelect(t.id)}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 aspect-square ${isSelected
                            ? 'bg-indigo-600/20 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.3)] scale-105 z-10'
                            : 'bg-gray-700/30 border-gray-600/50 hover:bg-gray-700 hover:border-gray-500 hover:-translate-y-0.5'
                            }`}
                    >
                        <div className="w-8 h-8 sm:w-10 sm:h-10 mb-2 flex items-center justify-center">
                            <img
                                src={t.icon}
                                alt={t.name}
                                className={`w-full h-full object-contain ${isSelected ? 'opacity-100 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]' : 'opacity-60 grayscale-[0.5]'
                                    } invert`}
                            />
                        </div>
                        <span className={`text-[10px] sm:text-xs font-bold text-center leading-tight ${isSelected ? 'text-indigo-300' : 'text-gray-400'
                            }`}>
                            {t.name.split(' (')[0]}
                        </span>
                    </button>
                );
            })}
        </div>
    </div>
);

export default TypeSelector;
