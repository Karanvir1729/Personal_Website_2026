
import { motion } from 'framer-motion';
import { Terminal, FolderOpen, User, Rocket, BarChart3 } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';

export const Welcome = () => {
    const { closeWindow } = useOSStore();

    const handleLaunch = () => {
        closeWindow('welcome');
    };

    return (
        // Scrollable body + pinned footer: the card centres when it fits and
        // scrolls when it does not, while "Start Exploring" is always visible.
        <div className="h-full w-full bg-slate-900 text-white flex flex-col select-none">
            <div className="flex-1 min-h-0 overflow-auto custom-scrollbar">
                <div className="min-h-full flex items-center justify-center p-5 sm:p-6">
                    <motion.div
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="w-full max-w-3xl space-y-5 text-center"
                >
                    <div className="flex justify-center">
                        <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl">
                            <Rocket size={34} className="text-white" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                            Welcome to KaranOS
                        </h1>
                        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                            Hi, I'm <span className="font-semibold text-white">Karan</span>, co-founder and CEO of{' '}
                            <a href="https://genclass.dev" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4">GenClass</a>,
                            the open-source runtime that catches the bugs that raise no error in web apps: stale responses, double
                            submits and race conditions. Before that I built Daybot, an AI store builder, and RacketIQ. UofT
                            computer science 2026, Hack the North 2025 winner.
                        </p>
                        <p className="text-sm text-slate-400">
                            <code className="bg-slate-800 px-2 py-1 rounded text-green-400">npx genclass</code>
                            <span className="mx-2">·</span>
                            <a href="https://x.com/genClass_ai" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-200 underline underline-offset-4">@genClass_ai on X</a>
                        </p>
                    </div>

                    {/* auto-fit so the tiles wrap on the window's real width, not the viewport's */}
                    <div
                        className="grid gap-3 text-left"
                        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}
                    >
                        <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                            <Terminal className="w-7 h-7 text-green-400 mb-2" />
                            <h3 className="font-bold mb-1">Terminal Power</h3>
                            <p className="text-slate-400 text-sm">
                                Type <code className="bg-slate-900 px-1 py-0.5 rounded text-green-400">help</code> for commands, or{' '}
                                <code className="bg-slate-900 px-1 py-0.5 rounded text-green-400">shiplog</code> for the numbers.
                            </p>
                        </div>
                        <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                            <BarChart3 className="w-7 h-7 text-cyan-400 mb-2" />
                            <h3 className="font-bold mb-1">Ship Log</h3>
                            <p className="text-slate-400 text-sm">
                                A year of output, counted: traction, App Store releases and Paxel reports.
                            </p>
                        </div>
                        <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                            <FolderOpen className="w-7 h-7 text-blue-400 mb-2" />
                            <h3 className="font-bold mb-1">File System</h3>
                            <p className="text-slate-400 text-sm">
                                Browse every project and role as real files in a real filesystem.
                            </p>
                        </div>
                        <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                            <User className="w-7 h-7 text-purple-400 mb-2" />
                            <h3 className="font-bold mb-1">About Me</h3>
                            <p className="text-slate-400 text-sm">
                                The longer story: GenClass, Daybot, IPPINKA, KPMG, research and side projects.
                            </p>
                        </div>
                    </div>

                    </motion.div>
                </div>
            </div>

            <div className="flex-shrink-0 border-t border-slate-800 bg-slate-900 px-6 py-4 text-center">
                <button
                    onClick={handleLaunch}
                    className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-500 hover:scale-105 focus:outline-none ring-offset-2 focus:ring-2 ring-blue-400"
                >
                    <span>Start Exploring</span>
                    <Rocket className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="mt-2 text-slate-500 text-sm">
                    Made with <span className="text-red-500 animate-pulse">❤️</span> by Karanvir
                </p>
            </div>
        </div>
    );
};
