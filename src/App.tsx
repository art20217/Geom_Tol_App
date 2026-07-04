import { Settings } from 'lucide-react';

import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
import TypeSelector from './components/TypeSelector';
import DimensionSection from './components/DimensionSection';
import MethodSection from './components/MethodSection';
import ITSelection from './components/ITSelection';
import ResultCompare from './components/ResultCompare';
import KnowledgeCard from './components/KnowledgeCard';
import { useToleranceQuery } from './hooks/useToleranceQuery';

const App = () => {
    const q = useToleranceQuery();

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans pb-20">

            <AppHeader />

            <div className="max-w-4xl mx-auto px-4 mt-6 grid gap-6">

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
                />

                {/* Knowledge Card */}
                <KnowledgeCard currentType={q.currentType} />

            </div>

            <AppFooter />
        </div>
    );
};

export default App;
