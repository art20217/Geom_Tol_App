import { Table, Database, AlertTriangle } from 'lucide-react';
import { DATA_VERIFIED } from '../data/toleranceTables';

const AppHeader = () => (
    <div className="max-w-4xl mx-auto px-4 pt-6">
        <div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400">
                    <Table size={24} />
                </div>
                <div>
                    <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                        幾何公差查詢器
                        <span className="text-xs bg-gray-900 text-gray-400 px-2 py-1 rounded border border-gray-700">V3.0</span>
                    </h1>
                </div>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
                {!DATA_VERIFIED && (
                    <div className="text-xs font-bold text-amber-400 bg-amber-900/20 px-3 py-1.5 rounded border border-amber-700/40 flex items-center gap-1.5">
                        <AlertTriangle size={12} /> 資料待校驗
                    </div>
                )}
                <div className="text-xs font-mono text-gray-500 bg-gray-900/50 px-3 py-1.5 rounded border border-gray-800 flex items-center gap-2">
                    <Database size={12} /> TABLES 4-5 ~ 4-13
                </div>
            </div>
        </div>
    </div>
);

export default AppHeader;
