import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, PenTool, Cog, Ruler, AlertTriangle, Anchor } from 'lucide-react';
import { getKnowledge } from '../data/knowledge';
import type { ToleranceType } from '../data/toleranceTypes';

interface Props {
    currentType: ToleranceType;
}

const Section = ({ icon, title, color, children }: { icon: React.ReactNode; title: string; color: string; children: React.ReactNode }) => (
    <div className="space-y-2">
        <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${color}`}>
            {icon} {title}
        </h4>
        {children}
    </div>
);

const BulletList = ({ items }: { items: string[] }) => (
    <ul className="space-y-1.5">
        {items.map((item, i) => (
            <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                <span className="text-gray-600 mt-1 shrink-0">•</span>
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

const KnowledgeCard = ({ currentType }: Props) => {
    const [expanded, setExpanded] = useState(true);
    const k = getKnowledge(currentType.id);
    if (!k) return null;

    const typeName = currentType.name.split(' (')[0];

    return (
        <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 overflow-hidden">
            <button
                onClick={() => setExpanded(v => !v)}
                className="w-full bg-gray-900/30 px-6 py-3 border-b border-gray-700 flex items-center justify-between hover:bg-gray-900/50 transition-colors"
            >
                <div className="flex items-center gap-2">
                    <div className="bg-sky-500/20 p-1.5 rounded text-sky-400">
                        <BookOpen size={16} />
                    </div>
                    <h2 className="font-bold text-gray-200">{typeName} 設計知識</h2>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${k.needsDatum
                        ? 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                        : 'bg-teal-500/10 text-teal-300 border-teal-500/30'}`}>
                        {k.needsDatum ? '需要基準' : '不需基準'}
                    </span>
                </div>
                <div className="text-gray-500">{expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</div>
            </button>

            {expanded && (
                <div className="p-6 space-y-6">
                    {/* 定義與白話解釋 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-900/40 rounded-lg border border-gray-700/50 p-4 space-y-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                                <Anchor size={13} /> 定義 (ISO 1101)
                            </h4>
                            <p className="text-sm text-gray-300 leading-relaxed">{k.definition}</p>
                        </div>
                        <div className="bg-gray-900/40 rounded-lg border border-gray-700/50 p-4 space-y-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-400 flex items-center gap-1.5">
                                <Lightbulb size={13} /> 白話解釋
                            </h4>
                            <p className="text-sm text-gray-300 leading-relaxed">{k.explanation}</p>
                        </div>
                    </div>

                    {/* 要點四欄 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Section icon={<PenTool size={13} />} title="標註要點" color="text-indigo-400">
                            <BulletList items={k.annotationTips} />
                        </Section>
                        <Section icon={<Cog size={13} />} title="典型應用" color="text-emerald-400">
                            <BulletList items={k.applications} />
                        </Section>
                        <Section icon={<Ruler size={13} />} title="量測方法" color="text-cyan-400">
                            <BulletList items={k.measurement} />
                        </Section>
                        <Section icon={<AlertTriangle size={13} />} title="常見錯誤與注意" color="text-red-400">
                            <BulletList items={k.pitfalls} />
                        </Section>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KnowledgeCard;
