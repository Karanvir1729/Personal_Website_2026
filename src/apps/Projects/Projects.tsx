import React, { useState } from 'react';
import { ExternalLink, Github, FileText } from 'lucide-react';
import { projects } from '../../data/portfolio';
import { motion } from 'framer-motion';

const FILTERS = ['All', 'Live', 'ChatGPT Apps', 'iOS', 'AI/ML', 'Optimization', 'Game'] as const;

// Maps a filter chip to the tech/description terms that should match it.
const FILTER_TERMS: Record<string, string[]> = {
    'ChatGPT Apps': ['chatgpt app'],
    iOS: ['ios', 'swift', 'expo', 'react native', 'godot', 'app store', 'testflight'],
    'AI/ML': ['ml', 'pytorch', 'llm', 'ai', 'computer vision', 'opencv', 'rag', 'nemotron', 'scikit', 'reinforcement', 'codet5', 'plbart', 'hugging face'],
    Optimization: ['scip', 'cplex', 'pyomo', 'optimization', 'alpha-beta', 'prophet', 'milp'],
    Game: ['godot', 'game design', 'gdscript'],
};

export const Projects: React.FC = () => {
    const [filter, setFilter] = useState<string>('All');

    const matches = (project: (typeof projects)[number]) => {
        if (filter === 'All') return true;
        if (filter === 'Live') return Boolean(project.links.demo);
        const terms = FILTER_TERMS[filter] ?? [filter.toLowerCase()];
        const haystack = [...project.tech, project.description].join(' ').toLowerCase();
        return terms.some((term) => haystack.includes(term));
    };

    const visible = projects.filter(matches);

    return (
        <div className="h-full bg-[#1e1e2e] text-[#cdd6f4] flex flex-col p-6 overflow-hidden">
            <div className="flex items-baseline gap-3 mb-4">
                <h1 className="text-2xl font-bold">Projects</h1>
                <span className="text-xs text-white/40">Newest first · {projects.length} shipped</span>
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 custom-scrollbar">
                {FILTERS.map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-3 py-1 rounded-full text-sm border transition-colors whitespace-nowrap ${filter === f ? 'bg-blue-500 border-blue-500 text-white' : 'border-white/20 hover:bg-white/10'}`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar pr-1">
                {/* auto-fit tracks respond to the window width, not the viewport;
                    items-start lets each card size to its own content. */}
                <div
                    className="grid gap-5 items-start pb-2"
                    style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}
                >

                    {visible.map((p) => (
                        <motion.div
                            // Ensures proper list rendering and state stability for Framer Motion.
                            key={p.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-4 hover:border-white/20 transition-colors min-w-0"
                        >
                            <div className="min-w-0">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                    <h3 className="text-lg font-bold text-blue-400 break-words">{p.title}</h3>
                                </div>
                                {p.highlight && (
                                    <span className="inline-block text-[11px] bg-blue-500/15 text-blue-300 border border-blue-400/20 px-2 py-0.5 rounded-full mb-2">
                                        {p.highlight}
                                    </span>
                                )}
                                <p className="text-sm text-white/60 leading-relaxed">{p.description}</p>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {p.tech.map(t => (
                                    <span key={t} className="text-xs bg-white/10 px-2 py-1 rounded text-white/80">{t}</span>
                                ))}
                            </div>

                            <div className="flex gap-3 pt-2 border-t border-white/5">
                                {p.links.repo && (
                                    <a href={p.links.repo} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs hover:text-white transition-colors">
                                        <Github size={14} /> Code
                                    </a>
                                )}
                                {p.links.demo && (
                                    <a href={p.links.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs hover:text-white transition-colors">
                                        <ExternalLink size={14} /> Live
                                    </a>
                                )}
                                {p.links.docs && (
                                    <a href={p.links.docs} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs hover:text-white transition-colors">
                                        <FileText size={14} /> Docs
                                    </a>
                                )}
                                {!p.links.repo && !p.links.demo && !p.links.docs && (
                                    <span className="text-xs text-white/30 italic">{p.status ?? 'No public link'}</span>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};
