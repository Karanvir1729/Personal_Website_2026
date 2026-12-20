import { ExternalLink, Github, Bomb } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';
import { apps } from '../../apps/registry';
import { GenClassMark } from './GenClassMark';

// The large desktop tile: what I am building now.
export const GenClassWidget = () => {
    return (
        <div className="bg-[#15171F]/90 backdrop-blur-md rounded-xl border border-amber-300/30 w-full h-full shadow-2xl p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
            <GenClassMark className="absolute -bottom-6 -right-4 w-40 h-40 text-white/5 pointer-events-none" />

            <div className="relative z-10">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg">
                        <GenClassMark className="w-7 h-7 text-[#E9EBF1]" />
                    </div>
                    <div>
                        <p className="text-amber-300 text-[11px] font-semibold uppercase tracking-widest">What I'm building</p>
                        <h3 className="text-white font-bold text-xl leading-tight">GenClass</h3>
                    </div>
                </div>
                <p className="text-white/80 text-sm leading-relaxed mt-3">
                    The open-source runtime that catches the bugs that raise no error: stale responses, double
                    submits and race conditions, with the evidence.
                </p>
            </div>

            <div className="relative z-10 flex items-center gap-2 mt-3 flex-wrap">
                <code className="bg-black/60 border border-white/10 rounded-md px-3 py-1.5 text-sm text-white font-mono">
                    <span className="text-green-400">$</span> npx genclass
                </code>
                <button
                    onClick={() => useOSStore.getState().launchApp('buglab', apps.buglab.component, { title: apps.buglab.title, icon: apps.buglab.icon, size: { width: apps.buglab.width || 900, height: apps.buglab.height || 700 } })}
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white text-sm font-bold rounded-md px-3 py-1.5 shadow-[0_0_18px_rgba(255,107,44,0.6)]"
                >
                    <Bomb className="w-3.5 h-3.5" /> Break this site
                </button>
                <a
                    href="https://genclass.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-amber-300 hover:bg-amber-200 text-black text-sm font-semibold rounded-md px-3 py-1.5 transition-colors"
                >
                    genclass.dev <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                    href="https://github.com/genclass-dev/GenClass"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-md px-3 py-1.5 transition-colors"
                >
                    <Github className="w-3.5 h-3.5" /> Code
                </a>
            </div>
        </div>
    );
};
