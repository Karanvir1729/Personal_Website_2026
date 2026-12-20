import { ExternalLink } from 'lucide-react';

const XLogo = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

export const XWidget = () => {
    return (
        <a
            href="https://x.com/genClass_ai"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-black/70 backdrop-blur-md p-4 rounded-xl border border-white/20 w-72 shadow-2xl transition-all hover:bg-black group relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <XLogo className="w-24 h-24 text-white" />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                    <div className="bg-white p-2 rounded-lg">
                        <XLogo className="w-6 h-6 text-black" />
                    </div>
                    <div>
                        <h3 className="text-white font-medium leading-tight">X</h3>
                        <p className="text-white/60 text-xs">Building GenClass in public</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-white/50 ml-auto group-hover:text-white transition-colors" />
                </div>

                <h4 className="text-white font-semibold text-lg">@genClass_ai</h4>
            </div>
        </a>
    );
};
