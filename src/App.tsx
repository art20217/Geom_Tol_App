import { useState } from 'react';
import { Settings, Sparkles, Table } from 'lucide-react';

import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
import TypeSelector from './components/TypeSelector';
import DimensionSection from './components/DimensionSection';
import MethodSection from './components/MethodSection';
import ITSelection from './components/ITSelection';
import ResultCompare from './components/ResultCompare';
import KnowledgeCard from './components/KnowledgeCard';
import RecommendWizard from './components/RecommendWizard';
import { useToleranceQuery } from './hooks/useToleranceQuery';

type Mode = 'wizard' | 'expert';

const App = () => {
    const [mode, setMode] = useState<Mode>('wizard');
    const q = useToleranceQuery();

    // 應用場合 →「帶入查表」：套用類型/IT/尺寸並自動對齊加工法與精度
    const handleApply = (typeId: string, it: number, dimension: string) => {
        q.applyRecommendation(typeId, it, dimension);
        setMode('expert');
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans pb-20">

            <AppHeader />

            {/* Mode Tabs */}
            <div className="max-w-4xl mx-auto px-4 mt-6">
                <div className="grid grid-cols-2 gap-2 bg-gray-800 rounded-xl border border-gray-700 p-1.5">
                    <button
                        onClick={() => setMode('wizard')}
                        className={`py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${mode === 'wizard'
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                            : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                            }`}
                    >
                        <Sparkles size={15} /> 應用場合
                    </button>
                    <button
                        onClick={() => setMode('expert')}
                        className={`py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${mode === 'expert'
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                            : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                            }`}
                    >
                        <Table size={15} /> 直接查表
                    </button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 mt-6 grid gap-6">

                {mode === 'wizard' ? (
                    <RecommendWizard onApply={handleApply} />
                ) : (
                    <>
                        {/* Step 1: Config */}
                        <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 overflow-hidden">
                            <div className="bg-gray-900/30 px-6 py-3 border-b border-gray-700 flex items-center gap-2">
                                <div className="bg-indigo-500/20 p-1.5 rounded text-indigo-400">
                                    <Settings size={16} />
                                </div>
                                <h2 className="font-bold text-gray-200">查詢條件</h2>
                            </div>

                            <div className="p-6 space-y-8">
                                <TypeSelector selectedTypeId={q.selectedTypeId} onSelect={q.setSelectedTypeId} />
                                <DimensionSection
                                    dimension={q.dimension}
                                    onChange={q.setDimension}
                                    currentType={q.currentType}
                                    isOutOfRange={q.isOutOfRange}
                                />
                            </div>
                        </div>

                        {/* Step 2: Method & Precision */}
                        <MethodSection
                            methodTable={q.currentType.methodTable}
                            availableMethods={q.availableMethods}
                            selectedMethodId={q.selectedMethodId}
                            onSelectMethod={q.setSelectedMethodId}
                            availablePrecisions={q.availablePrecisions}
                            selectedPrecisionId={q.selectedPrecisionId}
                            onSelectPrecision={q.setSelectedPrecisionId}
                        />

                        {/* Step 3: Dual IT Selection */}
                        <ITSelection
                            recommendedRange={q.recommendedRange}
                            selectedIT={q.selectedIT}
                            onSelectIT={q.setSelectedIT}
                            customIT={q.customIT}
                            onCustomIT={q.setCustomIT}
                            methodName={q.currentMethodName}
                            precisionName={q.currentPrecisionName}
                        />

                        {/* Result Comparison Card */}
                        <ResultCompare
                            resultSystem={q.resultSystem}
                            resultCustom={q.resultCustom}
                            selectedIT={q.selectedIT}
                            customIT={q.customIT}
                            dimension={q.dimension}
                            isOutOfRange={q.isOutOfRange}
                            typeName={q.currentType.name}
                            methodName={q.currentMethodName}
                            precisionName={q.currentPrecisionName}
                        />

                        {/* Knowledge Card */}
                        <KnowledgeCard currentType={q.currentType} />
                    </>
                )}

            </div>

            <AppFooter />
        </div>
    );
};

export default App;
