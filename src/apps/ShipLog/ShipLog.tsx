import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Lock, Quote, Rocket, Youtube } from 'lucide-react';
import shiplog from '../../data/shiplog.json';

interface HeroLink {
    label: string;
    url: string;
}

interface HeroTile {
    id: string;
    value: string;
    label: string;
    sub: string;
    links: HeroLink[];
}

interface PaxelStat {
    label: string;
    value: string;
}

interface PaxelReport {
    id: string;
    name: string;
    date: string;
    url: string;
    visibility: string;
    stats: PaxelStat[];
}

interface MonthEntry {
    month: string;
    hours: number;
    partial?: boolean;
}

interface TimelineEntry {
    period: string;
    title: string;
    detail: string;
}

const heroTiles: HeroTile[] = shiplog.hero;
const feature = shiplog.feature;
const paxelReports: PaxelReport[] = shiplog.paxel.reports;
const months: MonthEntry[] = shiplog.agentHours.months;
const timeline: TimelineEntry[] = shiplog.timeline;

const Section: React.FC<{ title: string; note?: string; children: React.ReactNode }> = ({ title, note, children }) => (
    <section className="space-y-3">
        <div>
            <h2 className="text-lg font-bold text-white">{title}</h2>
            {note && <p className="text-xs text-white/40 mt-1 max-w-3xl">{note}</p>}
        </div>
        {children}
    </section>
);

export const ShipLog: React.FC = () => {
    const peakHours = Math.max(...months.map((m) => m.hours));

    return (
        <div className="h-full bg-[#1e1e2e] text-[#cdd6f4] p-6 overflow-auto custom-scrollbar space-y-10">
            {/* Header */}
            <header className="space-y-2">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    <Rocket className="text-blue-400" />
                    Ship Log
                    <span className="text-xs font-normal text-white/40 border border-white/10 rounded-full px-3 py-1">
                        {shiplog.window}
                    </span>
                </h1>
                <p className="text-sm text-white/60 max-w-3xl leading-relaxed">{shiplog.intro}</p>
            </header>

            {/* Hero tiles: auto-fit tracks so they wrap on the window width, not the viewport */}
            <div className="grid gap-4 items-start" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
                {heroTiles.map((tile, i) => (
                    <motion.div
                        key={tile.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-2 hover:border-white/20 transition-colors"
                    >
                        <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                            {tile.value}
                        </span>
                        <span className="text-sm font-medium text-white/90">{tile.label}</span>
                        <span className="text-xs text-white/40 leading-relaxed">{tile.sub}</span>
                        {tile.links.length > 0 && (
                            <div className="flex flex-wrap gap-3 pt-2 mt-auto border-t border-white/5">
                                {tile.links.map((link) => (
                                    <a
                                        key={link.url}
                                        href={link.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                                    >
                                        <ExternalLink size={12} /> {link.label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* As seen on YouTube */}
            <a
                href={feature.url}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col sm:flex-row gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:border-white/20 transition-colors group"
            >
                <img
                    src={feature.thumbnail}
                    alt=""
                    loading="lazy"
                    className="w-full sm:w-48 flex-shrink-0 aspect-video object-cover rounded-lg border border-white/10"
                />
                <div className="min-w-0 space-y-1">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-red-400/80">
                        <Youtube size={13} /> {feature.kicker}
                    </span>
                    <h3 className="font-semibold text-white group-hover:text-blue-300 transition-colors">
                        {feature.title}
                    </h3>
                    <p className="text-xs text-white/40">{feature.channel}</p>
                    <p className="text-sm text-white/60 leading-relaxed">{feature.blurb}</p>
                    <span className="inline-flex items-center gap-1 text-xs text-blue-400 pt-1">
                        <ExternalLink size={12} /> Watch the review
                    </span>
                </div>
            </a>

            {/* Paxel */}
            <Section title={shiplog.paxel.title} note={shiplog.paxel.blurb}>
                <div className="space-y-3">
                    {paxelReports.map((report) => (
                        <div
                            key={report.id}
                            className="bg-white/5 border border-white/10 rounded-lg p-4 hover:border-white/20 transition-colors"
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-blue-400">{report.name}</h3>
                                    {report.visibility === 'private' && (
                                        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-white/30 border border-white/10 rounded px-1.5 py-0.5">
                                            <Lock size={10} /> private
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-white/40">{report.date}</span>
                                    {report.url && (
                                        <a
                                            href={report.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                                        >
                                            <ExternalLink size={12} /> Read the report
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {report.stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="bg-black/20 border border-white/5 rounded px-3 py-2 min-w-[110px]"
                                    >
                                        <div className="text-sm font-semibold text-white">{stat.value}</div>
                                        <div className="text-[11px] text-white/40">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-xs text-white/40">{shiplog.paxel.privacyNote}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {shiplog.paxel.quotes.map((quote) => (
                        <blockquote
                            key={quote.source}
                            className="bg-white/5 border-l-2 border-blue-400/60 rounded-r-lg p-4 space-y-2"
                        >
                            <Quote size={14} className="text-blue-400/60" />
                            <p className="text-sm text-white/75 italic leading-relaxed">{quote.text}</p>
                            <footer className="text-xs text-white/35">{quote.source}</footer>
                        </blockquote>
                    ))}
                </div>
            </Section>

            {/* Agent hours bar strip */}
            <Section title={shiplog.agentHours.title} note={shiplog.agentHours.note}>
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                    <div className="flex items-end gap-3 sm:gap-5 h-48">
                        {months.map((m) => (
                            <div key={m.month} className="flex-1 h-full flex flex-col items-center justify-end gap-2">
                                <span className="text-xs font-semibold text-white/80">
                                    {m.hours}
                                    {shiplog.agentHours.unit}
                                </span>
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${(m.hours / peakHours) * 100}%` }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                    className={`w-full rounded-t ${m.partial
                                        ? 'bg-gradient-to-t from-blue-500/25 to-purple-500/25 border border-dashed border-white/20'
                                        : 'bg-gradient-to-t from-blue-500/70 to-purple-500/70'
                                        }`}
                                />
                                <span className="text-xs text-white/50">{m.month}</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-[11px] text-white/30 mt-4 text-center">
                        Dashed bar = month to date. Peak month: {peakHours}
                        {shiplog.agentHours.unit}.
                    </p>
                </div>
            </Section>

            {/* Shipping timeline */}
            <Section title="Shipping timeline">
                <div className="relative">
                    <div className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-white/10" />
                    <ol className="space-y-5 pl-8">
                        {timeline.map((item) => (
                            <li key={item.period} className="relative">
                                <span className="absolute -left-8 top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#1e1e2e]" />
                                <div className="flex flex-wrap items-baseline gap-x-3">
                                    <span className="text-xs font-mono text-white/40 uppercase tracking-wide">
                                        {item.period}
                                    </span>
                                    <h3 className="font-semibold text-white">{item.title}</h3>
                                </div>
                                <p className="text-sm text-white/60 mt-1 leading-relaxed">{item.detail}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </Section>

            {/* Honesty footnote */}
            <footer className="border-t border-white/10 pt-4 pb-2">
                <p className="text-[11px] text-white/35 leading-relaxed max-w-3xl">
                    <strong className="text-white/50">How these numbers were made.</strong> {shiplog.footnote}
                </p>
            </footer>
        </div>
    );
};
