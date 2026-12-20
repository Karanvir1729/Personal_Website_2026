// Bug Lab: a live GenClass demo. The visitor causes two real bugs against a real (deliberately slow) API, and the
// GenClass runtime running on this page reports them, or fixes them, with the evidence. Nothing here is scripted:
// every "caught" card is a decision the runtime made, and an explosion only fires when one arrives. There is no
// "do it for me" button on purpose: GenClass reads real typing and real clicks, and a scripted one is not the same bug.
import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Bomb, Eye, ShieldCheck, PowerOff, RotateCcw, ChevronDown, ChevronRight, Copy, Check, Cpu, Keyboard, MousePointerClick, ExternalLink } from 'lucide-react';
import { rt } from '../../genclass';
import { boomAt, barrage, shake } from '../../fx/boom';
import { GenClassMark } from '../../components/os/GenClassMark';

type Mode = 'off' | 'observe' | 'guard';
interface SearchState { query: string; results: string[] }
interface Caught { key: number; decisionId: string; kind: 'detect' | 'possible' | 'intervene'; message: string; facts: string[]; timeline: string[]; situation: string }

// The lab's state goes through GenClass, as the README shows: one atom for the search, one guarded value for the cart.
const search = rt.atom<SearchState>('search', { query: '', results: [] });
const cartStore = { count: 0, orders: new Set<string>(), ordersSeen: 0, subs: new Set<() => void>() };
const cart = rt.guard<number>('cart.count', {
    get: () => cartStore.count,
    set: (v: number) => { cartStore.count = v; cartStore.subs.forEach((f) => f()); },
});
const subscribeCart = (f: () => void) => { cartStore.subs.add(f); return () => { cartStore.subs.delete(f); }; };

// The two handlers, written the way a small app writes them: no cancellation, no idempotency key.
async function runSearch(q: string) {
    const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
    const data = await r.json();
    search.set((s) => ({ ...s, results: data.results, query: data.q }));
}
async function addToCart() {
    const r = await fetch('/api/cart', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ item: 'Reading lamp', count: cartStore.count }) });
    const data = await r.json();
    if (typeof data.orderId === 'string') cartStore.orders.add(data.orderId); // one id per request the server really got
    cartStore.ordersSeen = cartStore.orders.size;
    cart.set(data.count);
    cartStore.subs.forEach((f) => f());
}

let caughtKey = 0;
// The lab shows what GenClass decides about the lab's own two bugs. The runtime watches the whole page, so it also
// flags other things (a widget's request to another site failing, say); those stay in the console, not in this list.
const aboutTheLab = (text: string) => /\/api\/(search|cart)|\bsearch\.(query|results)|\bcart\.count/.test(text);

const ModeButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string; sub: string; tone: string }> = ({ active, onClick, icon, label, sub, tone }) => (
    <button
        onClick={onClick}
        className={`flex-1 min-w-[130px] text-left rounded-lg border px-3 py-2 transition-all ${active ? `${tone} shadow-lg scale-[1.02]` : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/60'}`}
    >
        <div className="flex items-center gap-2 font-bold text-sm">{icon}{label}</div>
        <div className="text-[11px] opacity-80 leading-tight mt-0.5">{sub}</div>
    </button>
);

export const BugLab: React.FC = () => {
    const rootRef = useRef<HTMLDivElement>(null);
    const [mode, setModeState] = useState<Mode>('observe');
    const [status, setStatus] = useState(() => rt.status);
    const [typed, setTyped] = useState('');
    const [pending, setPending] = useState(0);
    const [intended, setIntended] = useState(0);
    const [cartPending, setCartPending] = useState(0);
    const [caught, setCaught] = useState<Caught[]>([]);
    const [open, setOpen] = useState<number | null>(null);
    const [copied, setCopied] = useState(false);
    const lastClick = useRef(0);
    const s = useSyncExternalStore(search.subscribe, search.get);
    const orders = useSyncExternalStore(subscribeCart, () => cartStore.ordersSeen);

    const applyMode = (m: Mode) => {
        setModeState(m);
        if (m === 'off') { rt.pause(); return; }
        rt.resume();
        rt.setMode(m);
    };

    useEffect(() => {
        applyMode('observe');
        const offStatus = rt.on('status', (st) => setStatus({ ...st }));
        // Every decision the model flags as a likely problem becomes a card; an action GenClass took turns its card green.
        const offDecide = rt.on('decide', (d) => {
            if (d.detection !== 'likely' && d.detection !== 'possible') return;
            const likely = d.detection === 'likely';
            const ex = rt.explain(d.id);
            if (!aboutTheLab(`${ex?.message ?? ''} ${d.subject ?? ''}`)) return;
            const item: Caught = { key: ++caughtKey, decisionId: d.id, kind: likely ? 'detect' : 'possible', message: ex?.message ?? `${d.diagnosis} (${d.id})`, facts: ex?.facts ?? [], timeline: ex?.timeline ?? [], situation: ex?.situationText ?? '' };
            setCaught((c) => (c.some((x) => x.decisionId === d.id) ? c : [item, ...c].slice(0, 20)));
            boomAt(rootRef.current, likely ? 1.7 : 0.8);
            if (likely) { shake(480, 12); barrage(4, 0.9); }
        });
        const offAct = rt.on('act', (a) => {
            const ex = rt.explain(a.id);
            if (!aboutTheLab(`${ex?.message ?? ''} ${a.changed} ${a.subject ?? ''}`)) return;
            const item: Caught = { key: ++caughtKey, decisionId: a.decisionId, kind: 'intervene', message: ex?.message ?? a.changed, facts: ex?.facts ?? [], timeline: ex?.timeline ?? [], situation: ex?.situationText ?? '' };
            setCaught((c) => [item, ...c.filter((x) => x.decisionId !== a.decisionId)].slice(0, 20));
            boomAt(rootRef.current, 1.2);
            barrage(3, 0.7);
        });
        void rt.ready.then(() => setStatus({ ...rt.status })).catch(() => undefined);
        boomAt(rootRef.current, 1.1); // the lab opens with a bang
        return () => { offStatus(); offDecide(); offAct(); rt.resume(); };
    }, []);

    const doSearch = (q: string) => {
        setTyped(q);
        setPending((n) => n + 1);
        void runSearch(q).catch(() => undefined).finally(() => setPending((n) => n - 1));
    };
    const doAdd = () => {
        const now = Date.now();
        if (now - lastClick.current > 700) setIntended((n) => n + 1); // presses close together are one intention
        lastClick.current = now;
        setCartPending((n) => n + 1);
        void addToCart().catch(() => undefined).finally(() => setCartPending((n) => n - 1));
    };
    const reset = () => {
        setTyped('');
        setIntended(0);
        setCaught([]);
        setOpen(null);
        search.set({ query: '', results: [] });
        cartStore.orders.clear();
        cartStore.ordersSeen = 0;
        cart.set(0);
        cartStore.subs.forEach((f) => f());
    };
    const copy = () => {
        void navigator.clipboard?.writeText('npx genclass').then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1500); });
    };

    const settled = pending === 0;
    const stale = settled && typed !== '' && s.query !== typed.toLowerCase();
    const fresh = settled && typed !== '' && s.query === typed.toLowerCase();
    const doubled = cartPending === 0 && orders > intended;
    const ready = status.state === 'ready';
    const pct = typeof status.progress === 'number' ? Math.round((status.progress <= 1 ? status.progress * 100 : status.progress)) : null;

    return (
        <div ref={rootRef} className="h-full bg-[#0B0D14] text-[#E9EBF1] overflow-auto custom-scrollbar">
            <div className="p-5 sm:p-6 space-y-4 max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex items-start gap-4 flex-wrap">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-[0_0_40px_rgba(255,107,44,0.5)]">
                        <Bomb className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1 min-w-[240px]">
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Break this website.</h1>
                        <p className="text-white/70 mt-1 leading-relaxed">
                            I'm Karan. I build <a className="text-amber-300 font-semibold hover:underline" href="https://genclass.dev" target="_blank" rel="noopener noreferrer">GenClass</a>, and it is running on this page right now.
                            Cause a bug below. No error gets thrown, so nothing else would notice. Watch what GenClass does.
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="text-4xl font-black tabular-nums text-amber-300 leading-none">{caught.length}</div>
                        <div className="text-[11px] uppercase tracking-widest text-white/50 mt-1">detections live</div>
                    </div>
                </div>

                {/* Model status */}
                <div className={`rounded-lg border px-3 py-2 text-sm flex items-center gap-2 flex-wrap ${ready ? 'border-green-400/30 bg-green-400/10 text-green-200' : status.state === 'error' ? 'border-red-400/40 bg-red-400/10 text-red-200' : 'border-cyan-300/30 bg-cyan-300/10 text-cyan-100'}`}>
                    <Cpu className="w-4 h-4 shrink-0" />
                    {ready ? (
                        <span>The model is loaded and running <strong>in your browser</strong>{status.device ? <> on <strong>{String(status.device).toUpperCase()}</strong></> : null}. Nothing you do here is sent to a server to be judged.</span>
                    ) : status.state === 'error' ? (
                        <span>The model could not load in this browser, so GenClass is only recording here. The bugs below still happen.</span>
                    ) : (
                        <>
                            <span>Downloading a small neural network into your browser{pct !== null ? `: ${pct}%` : '…'} Catches start once it is ready.</span>
                            <span className="flex-1 min-w-[80px] h-1.5 rounded bg-white/10 overflow-hidden"><span className="block h-full bg-cyan-300 transition-all" style={{ width: `${pct ?? 8}%` }} /></span>
                        </>
                    )}
                </div>

                {/* Mode */}
                <div className="flex gap-2 flex-wrap">
                    <ModeButton active={mode === 'off'} onClick={() => applyMode('off')} icon={<PowerOff className="w-4 h-4" />} label="GenClass off" sub="The bugs happen. Nobody knows." tone="border-white/40 bg-white/15 text-white" />
                    <ModeButton active={mode === 'observe'} onClick={() => applyMode('observe')} icon={<Eye className="w-4 h-4" />} label="Watch" sub="Reports the bug with evidence. Changes nothing." tone="border-amber-300/70 bg-amber-300/15 text-amber-100" />
                    <ModeButton active={mode === 'guard'} onClick={() => applyMode('guard')} icon={<ShieldCheck className="w-4 h-4" />} label="Fix" sub="Stops the bug before the user sees it. Threshold lowered for this demo." tone="border-green-400/70 bg-green-400/15 text-green-100" />
                    <button onClick={reset} className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-3 text-sm text-white/70 flex items-center gap-2"><RotateCcw className="w-4 h-4" />Reset</button>
                </div>

                {/* Scenarios */}
                <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                    {/* Stale search */}
                    <div className={`rounded-xl border p-4 transition-colors ${stale ? 'border-red-500/70 bg-red-500/10' : fresh ? 'border-green-400/40 bg-white/5' : 'border-white/10 bg-white/5'}`}>
                        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-300 font-semibold"><Keyboard className="w-4 h-4" />Bug 1 · the stale response</div>
                        <p className="text-sm text-white/60 mt-1">Type <code className="bg-black/50 px-1 rounded text-white">rea</code> quickly. The first request is the slowest, so its answer lands last, over the right one.</p>
                        <div className="flex gap-2 mt-3">
                            <input
                                value={typed}
                                onChange={(e) => doSearch(e.target.value)}
                                placeholder="Search the shop…"
                                className="flex-1 min-w-0 bg-black/50 border border-white/15 rounded-lg px-3 py-2 text-white placeholder-white/30 outline-none focus:border-cyan-300"
                            />
                        </div>
                        <div className="mt-3 text-sm min-h-[124px]">
                            <div className="text-white/50">
                                You typed <strong className="text-white">"{typed}"</strong> · page shows results for <strong className={stale ? 'text-red-400' : 'text-white'}>"{s.query}"</strong>
                                {!settled && <span className="ml-2 text-cyan-300 animate-pulse">{pending} request{pending === 1 ? '' : 's'} in flight…</span>}
                            </div>
                            <ul className="mt-1.5 grid grid-cols-2 gap-x-3 text-white/80">
                                {s.results.slice(0, 8).map((n) => <li key={n} className="truncate">· {n}</li>)}
                            </ul>
                            {stale && <div className="mt-2 font-bold text-red-400">WRONG RESULTS. No error was thrown.</div>}
                            {fresh && mode === 'guard' && <div className="mt-2 font-bold text-green-300">Correct. The stale answer was dropped.</div>}
                        </div>
                    </div>

                    {/* Double submit */}
                    <div className={`rounded-xl border p-4 transition-colors ${doubled ? 'border-red-500/70 bg-red-500/10' : 'border-white/10 bg-white/5'}`}>
                        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-orange-300 font-semibold"><MousePointerClick className="w-4 h-4" />Bug 2 · the double submit</div>
                        <p className="text-sm text-white/60 mt-1">Double-click the button, the way an impatient customer does. Each press sends its own request, and the server makes an order for each.</p>
                        <div className="flex gap-2 mt-3 flex-wrap">
                            <button onClick={doAdd} className="rounded-lg bg-orange-500 hover:bg-orange-400 active:scale-95 transition-transform text-white font-bold px-5 py-2">Add to cart</button>
                        </div>
                        <div className="mt-3 text-sm min-h-[124px]">
                            <div className="flex gap-6">
                                <div><div className="text-white/50 text-xs uppercase tracking-wider">Orders you wanted</div><div className="text-3xl font-black tabular-nums">{intended}</div></div>
                                <div><div className="text-white/50 text-xs uppercase tracking-wider">Orders the server got</div><div className={`text-3xl font-black tabular-nums ${doubled ? 'text-red-400' : ''}`}>{orders}</div></div>
                            </div>
                            {cartPending > 0 && <div className="text-orange-300 animate-pulse mt-1">{cartPending} request{cartPending === 1 ? '' : 's'} in flight…</div>}
                            {doubled && <div className="mt-2 font-bold text-red-400">ORDERED TWICE. No error was thrown.</div>}
                            {cartPending === 0 && intended > 0 && orders === intended && mode === 'guard' && <div className="mt-2 font-bold text-green-300">One intention, one order. The duplicate was merged.</div>}
                        </div>
                    </div>
                </div>

                {/* What GenClass caught */}
                <div className="rounded-xl border border-amber-300/30 bg-[#15171F] p-4">
                    <div className="flex items-center gap-2">
                        <GenClassMark className="w-5 h-5 text-[#E9EBF1]" />
                        <h2 className="font-bold">What GenClass caught</h2>
                        <span className="text-xs text-white/40">every card is a real decision by the runtime on this page</span>
                    </div>
                    {caught.length === 0 ? (
                        <p className="text-sm text-white/50 mt-2">
                            {mode === 'off' ? 'GenClass is off. Break something, then turn on Watch and do it again.' : ready ? 'Nothing yet. Go break something.' : 'Waiting for the model to finish loading.'}
                        </p>
                    ) : (
                        <ul className="mt-3 space-y-2">
                            {caught.map((c) => (
                                <li key={c.key} className={`rounded-lg border ${c.kind === 'intervene' ? 'border-green-400/40 bg-green-400/5' : c.kind === 'possible' ? 'border-white/15 bg-white/5' : 'border-amber-300/40 bg-amber-300/5'}`}>
                                    <button onClick={() => setOpen(open === c.key ? null : c.key)} className="w-full text-left p-3 flex gap-2 items-start">
                                        {open === c.key ? <ChevronDown className="w-4 h-4 mt-0.5 shrink-0" /> : <ChevronRight className="w-4 h-4 mt-0.5 shrink-0" />}
                                        <span className="text-sm leading-relaxed">
                                            <span className={`font-black mr-2 ${c.kind === 'intervene' ? 'text-green-300' : c.kind === 'possible' ? 'text-white/60' : 'text-amber-300'}`}>{c.kind === 'intervene' ? 'FIXED' : c.kind === 'possible' ? 'SUSPECTED' : 'CAUGHT'}</span>
                                            {c.message.replace(/^\[GenClass\]\s*/, '')}
                                        </span>
                                    </button>
                                    {open === c.key && (
                                        <div className="px-4 pb-4 text-xs space-y-3 text-white/70">
                                            {c.facts.length > 0 && <div><div className="uppercase tracking-widest text-white/40 mb-1">The facts it measured</div><ul className="space-y-0.5 font-mono">{c.facts.map((f, i) => <li key={i}>· {f}</li>)}</ul></div>}
                                            {c.timeline.length > 0 && <div><div className="uppercase tracking-widest text-white/40 mb-1">The timeline</div><ul className="space-y-0.5 font-mono">{c.timeline.map((f, i) => <li key={i}>{f}</li>)}</ul></div>}
                                            {c.situation && <div><div className="uppercase tracking-widest text-white/40 mb-1">Exactly what the model read</div><pre className="bg-black/50 rounded p-2 overflow-auto max-h-56 whitespace-pre-wrap">{c.situation}</pre></div>}
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Take it home */}
                <div className="rounded-xl border border-white/10 bg-gradient-to-r from-orange-500/20 via-amber-300/10 to-transparent p-4 flex items-center gap-3 flex-wrap">
                    <div className="flex-1 min-w-[220px]">
                        <div className="font-bold">Your app has these bugs too. You just can't see them.</div>
                        <div className="text-sm text-white/60">Open source. One command. It only reports until you tell it to fix.</div>
                    </div>
                    <button onClick={copy} className="font-mono bg-black/60 border border-white/15 hover:border-amber-300 rounded-lg px-4 py-2 flex items-center gap-2">
                        <span className="text-green-400">$</span> npx genclass {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-white/50" />}
                    </button>
                    <a href="https://genclass.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-amber-300 hover:bg-amber-200 text-black font-semibold rounded-lg px-4 py-2">genclass.dev <ExternalLink className="w-4 h-4" /></a>
                    <a href="https://github.com/genclass-dev/GenClass" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg px-4 py-2">Star on GitHub</a>
                </div>
            </div>
        </div>
    );
};
