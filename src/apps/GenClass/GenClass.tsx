import React from 'react';
import { ExternalLink, Github, Cpu, ShieldCheck, Bot, Zap, Bomb } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';
import { BugLab } from '../BugLab/BugLab';
import { GenClassMark } from '../../components/os/GenClassMark';
import content from '../../data/content.json';

const points = [
    {
        icon: <Cpu className="w-5 h-5 text-cyan-300" />,
        title: 'A model that runs in the browser',
        text: 'A small ONNX model in a Web Worker, on WebGPU or WASM, reads what happened in the page and says what went wrong.',
    },
    {
        icon: <ShieldCheck className="w-5 h-5 text-green-300" />,
        title: 'Never makes a correct app worse',
        text: 'By default it only reports. It never holds, delays or changes a request, a response or a state write. Fixing is opt-in.',
    },
    {
        icon: <Bot className="w-5 h-5 text-purple-300" />,
        title: 'Built for coding agents too',
        text: 'An MCP server lets Claude Code, Cursor and Codex replay a race in a real browser and prove the fix. A GitHub App reviews pull requests.',
    },
    {
        icon: <Zap className="w-5 h-5 text-amber-300" />,
        title: 'One line to add',
        text: 'React, Next.js, Vue, SvelteKit, Angular, Nuxt, Astro, Solid or plain HTML. Open source under Apache-2.0.',
    },
];

export const GenClass: React.FC = () => {
    const links = content.profile.links;

    return (
        <div className="h-full bg-[#0E111B] text-[#E9EBF1] overflow-auto custom-scrollbar">
            <div className="relative p-8 flex flex-col items-center text-center gap-5">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />

                <GenClassMark className="relative w-24 h-24 text-[#E9EBF1]" />
                <div className="relative">
                    <p className="text-amber-300 text-xs font-semibold uppercase tracking-widest">What I'm building</p>
                    <h1 className="text-4xl font-extrabold tracking-tight mt-1">GenClass</h1>
                    <p className="text-lg text-white/70 mt-2 max-w-xl">
                        The worst bugs in a web app never throw. GenClass is the open-source runtime that reports them
                        while they happen, with the evidence.
                    </p>
                </div>

                <code className="relative bg-black/60 border border-white/10 rounded-lg px-5 py-3 text-lg font-mono">
                    <span className="text-green-400">$</span> npx genclass
                </code>

                <div className="relative flex gap-3 flex-wrap justify-center">
                    <button
                        onClick={() => useOSStore.getState().launchApp('buglab', <BugLab />, { title: 'Bug Lab', icon: <Bomb size={24} />, size: { width: 1040, height: 800 } })}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-bold rounded-lg px-5 py-2.5 shadow-[0_0_24px_rgba(255,107,44,0.6)]"
                    >
                        <Bomb className="w-4 h-4" /> See it catch a bug, live
                    </button>
                    <a
                        href={links.genclass}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-amber-300 hover:bg-amber-200 text-black font-semibold rounded-lg px-5 py-2.5 transition-colors"
                    >
                        genclass.dev <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                        href={links.genclass_repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg px-5 py-2.5 transition-colors"
                    >
                        <Github className="w-4 h-4" /> Code on GitHub
                    </a>
                    <a
                        href={links.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg px-5 py-2.5 transition-colors"
                    >
                        Follow on X
                    </a>
                </div>

                <div className="relative w-full max-w-2xl bg-white/5 border border-white/10 rounded-xl p-5 text-left">
                    <p className="text-white/80 leading-relaxed">
                        A slow response lands over a newer one. A button gets pressed twice and charges twice. Nothing
                        throws, the error tracker stays quiet, and the user sees the wrong thing. GenClass watches the
                        app from inside the page and reports stale responses, double submits, race conditions and
                        inconsistent state.
                    </p>
                </div>

                <div
                    className="relative grid gap-3 w-full max-w-2xl text-left"
                    style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}
                >
                    {points.map((p) => (
                        <div key={p.title} className="bg-white/5 border border-white/10 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-1.5">
                                {p.icon}
                                <h3 className="font-bold text-white">{p.title}</h3>
                            </div>
                            <p className="text-sm text-white/60 leading-relaxed">{p.text}</p>
                        </div>
                    ))}
                </div>

                <p className="relative text-xs text-white/40">
                    Built with my brother and co-founder Mehar Khanna. Backed by Velocity at the University of Waterloo.
                </p>
            </div>
        </div>
    );
};
