
import { motion } from 'framer-motion';
import { Terminal, FolderOpen, User, Rocket, BarChart3 } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';

export const Welcome = () => {
    const { closeWindow } = useOSStore();

    const handleLaunch = () => {
        closeWindow('welcome');
    };

    return (
        <div className="h-full w-full bg-slate-900 text-white p-8 flex flex-col items-center justify-center text-center overflow-auto select-none">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl space-y-8"
            >
                <div className="flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl">
                        <Rocket size={48} className="text-white" />
                    </div>
                </div>

                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                        Welcome to KaranOS
                    </h1>
                    <p className="text-xl text-slate-300 leading-relaxed">
                        Hi, I'm <span className="font-semibold text-white">Karan</span> — co-founder and founding engineer at{' '}
                        <span className="font-semibold text-white">Daybot</span>, an AI store builder, and a 2026 UofT computer
                        science grad. I've shipped two apps to the iOS App Store, built ML and procurement systems at IPPINKA,
                        prototyped AI governance tooling at KPMG, and won Hack the North 2025.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                    <div className="p-5 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                        <Terminal className="w-8 h-8 text-green-400 mb-3" />
                        <h3 className="font-bold mb-2">Terminal Power</h3>
                        <p className="text-slate-400 text-sm">
                            Type <code className="bg-slate-900 px-1 py-0.5 rounded text-green-400">help</code> for commands, or{' '}
                            <code className="bg-slate-900 px-1 py-0.5 rounded text-green-400">shiplog</code> for the numbers.
                        </p>
                    </div>
                    <div className="p-5 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                        <BarChart3 className="w-8 h-8 text-cyan-400 mb-3" />
                        <h3 className="font-bold mb-2">Ship Log</h3>
                        <p className="text-slate-400 text-sm">
                            A year of output, counted: App Store releases, Paxel reports and agent hours by month.
                        </p>
                    </div>
                    <div className="p-5 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                        <FolderOpen className="w-8 h-8 text-blue-400 mb-3" />
                        <h3 className="font-bold mb-2">File System</h3>
                        <p className="text-slate-400 text-sm">
                            Browse every project and role as real files in a real filesystem.
                        </p>
                    </div>
                    <div className="p-5 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                        <User className="w-8 h-8 text-purple-400 mb-3" />
                        <h3 className="font-bold mb-2">About Me</h3>
                        <p className="text-slate-400 text-sm">
                            The longer story — Daybot, IPPINKA, KPMG, research and side projects.
                        </p>
                    </div>
                </div>

                <div className="pt-8">
                    <button
                        onClick={handleLaunch}
                        className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-500 hover:scale-105 focus:outline-none ring-offset-2 focus:ring-2 ring-blue-400"
                    >
                        <span>Start Exploring</span>
                        <Rocket className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <p className="mt-6 text-slate-500 text-sm">
                        Made with <span className="text-red-500 animate-pulse">❤️</span> by Karanvir
                    </p>
                </div>
            </motion.div>
        </div>
    );
};
