// Explosions. One full-screen canvas above everything, drawn only while something is burning.
// boom(x, y, power) throws sparks, debris, smoke and shockwave rings from a point; shake() rattles the page.
// The canvas never takes clicks and is marked data-genclass-ignore so it is never a cause in what GenClass records.

interface Spark { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; kind: 0 | 1 | 2 }
interface Ring { x: number; y: number; r: number; speed: number; life: number; max: number; color: string; width: number }
interface Flash { life: number; max: number; x: number; y: number; r: number }

const COLORS = ['#FFFFFF', '#FFD166', '#FF9F45', '#FF6B2C', '#FF4D4D', '#5EE6FF'];
const sparks: Spark[] = [];
const rings: Ring[] = [];
const flashes: Flash[] = [];
let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let last = 0;

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function ensureCanvas(): CanvasRenderingContext2D | null {
    if (ctx) return ctx;
    if (typeof document === 'undefined') return null;
    canvas = document.createElement('canvas');
    canvas.setAttribute('data-genclass-ignore', '');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000';
    document.body.appendChild(canvas);
    const resize = () => {
        if (!canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(window.innerWidth * dpr);
        canvas.height = Math.round(window.innerHeight * dpr);
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    return ctx;
}

function frame(now: number) {
    const c = ctx;
    if (!c || !canvas) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.05)); // the first frame's timestamp can precede start()
    last = now;
    c.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.life -= dt;
        if (f.life <= 0) { flashes.splice(i, 1); continue; }
        const t = f.life / f.max;
        const g = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * (1.4 - t * 0.4));
        g.addColorStop(0, `rgba(255,255,255,${0.95 * t})`);
        g.addColorStop(0.3, `rgba(255,209,102,${0.7 * t})`);
        g.addColorStop(0.7, `rgba(255,107,44,${0.35 * t})`);
        g.addColorStop(1, 'rgba(255,107,44,0)');
        c.fillStyle = g;
        c.fillRect(0, 0, window.innerWidth, window.innerHeight);
    }

    c.globalCompositeOperation = 'lighter';
    for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.life -= dt;
        if (r.life <= 0) { rings.splice(i, 1); continue; }
        r.r += r.speed * dt;
        r.speed *= 1 - 1.6 * dt;
        const t = r.life / r.max;
        c.globalAlpha = t;
        c.strokeStyle = r.color;
        c.lineWidth = r.width * t + 0.5;
        c.beginPath();
        c.arc(r.x, r.y, Math.max(0, r.r), 0, Math.PI * 2);
        c.stroke();
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= dt;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        const drag = s.kind === 2 ? 1.2 : 2.2;
        s.vx *= 1 - drag * dt;
        s.vy *= 1 - drag * dt;
        s.vy += (s.kind === 2 ? -30 : 520) * dt; // smoke rises, everything else falls
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const t = s.life / s.max;
        if (s.kind === 0) {
            // a streak along its velocity
            c.globalAlpha = Math.min(1, t * 1.6);
            c.strokeStyle = s.color;
            c.lineWidth = s.size * (0.4 + t);
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(s.x, s.y);
            c.lineTo(s.x - s.vx * 0.035, s.y - s.vy * 0.035);
            c.stroke();
        } else if (s.kind === 1) {
            c.globalAlpha = Math.min(1, t * 2);
            c.fillStyle = s.color;
            c.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
        } else {
            c.globalCompositeOperation = 'source-over';
            c.globalAlpha = 0.22 * t;
            c.fillStyle = s.color;
            c.beginPath();
            c.arc(s.x, s.y, s.size * (2 - t), 0, Math.PI * 2);
            c.fill();
            c.globalCompositeOperation = 'lighter';
        }
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';

    if (sparks.length || rings.length || flashes.length) raf = requestAnimationFrame(frame);
    else raf = 0;
}

function start() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
}

/** An explosion at (x, y) in viewport pixels. power: 0.2 is a click spark, 1 a blast, 2 fills the screen. */
export function boom(x: number, y: number, power = 1): void {
    if (!ensureCanvas()) return;
    const p = reduced() ? Math.min(power, 0.3) : power;
    const n = Math.round(46 * p + 6);
    for (let i = 0; i < n; i++) {
        const a = rand(0, Math.PI * 2);
        const v = rand(180, 900) * Math.sqrt(p);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120 * p, life: 0, max: 0, size: rand(1.5, 3.5), color: COLORS[(Math.random() * COLORS.length) | 0], kind: 0 });
    }
    for (let i = 0; i < Math.round(16 * p); i++) {
        const a = rand(0, Math.PI * 2);
        const v = rand(120, 560) * Math.sqrt(p);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 200, life: 0, max: 0, size: rand(3, 8), color: COLORS[1 + ((Math.random() * 4) | 0)], kind: 1 });
    }
    if (p >= 0.6) {
        for (let i = 0; i < Math.round(10 * p); i++) {
            sparks.push({ x: x + rand(-30, 30) * p, y: y + rand(-30, 30) * p, vx: rand(-60, 60), vy: rand(-90, -20), life: 0, max: 0, size: rand(18, 46) * p, color: '#3A3F52', kind: 2 });
        }
    }
    for (const s of sparks) if (!s.max) { s.max = s.kind === 2 ? rand(0.9, 1.7) : rand(0.45, 1.1) * (0.7 + p * 0.3); s.life = s.max; }
    const ringCount = p < 0.5 ? 1 : 3;
    for (let i = 0; i < ringCount; i++) {
        const max = 0.5 + 0.2 * i + 0.25 * p;
        rings.push({ x, y, r: 4, speed: (500 + 380 * i) * Math.sqrt(p), life: max, max, color: ['#FFFFFF', '#FFD166', '#FF6B2C'][i], width: (5 - i) * Math.min(p, 1.5) });
    }
    if (p >= 0.6) flashes.push({ x, y, r: 420 * p, life: 0.32, max: 0.32 });
    start();
}

/** A blast at the centre of an element (or of the screen). */
export function boomAt(el: Element | null | undefined, power = 1): void {
    const r = el?.getBoundingClientRect();
    if (r && r.width) boom(r.left + r.width / 2, r.top + r.height / 2, power);
    else boom(window.innerWidth / 2, window.innerHeight / 2, power);
}

/** A chain of blasts across the screen, for the big moments. */
export function barrage(count = 5, power = 1): void {
    for (let i = 0; i < count; i++) {
        window.setTimeout(() => boom(rand(0.15, 0.85) * window.innerWidth, rand(0.15, 0.75) * window.innerHeight, power * rand(0.6, 1.1)), i * 130);
    }
}

/** Rattles the whole page for a moment. */
export function shake(ms = 420, px = 10): void {
    if (reduced()) return;
    const root = document.getElementById('root');
    if (!root?.animate) return;
    const frames: Keyframe[] = [];
    const steps = 9;
    for (let i = 0; i <= steps; i++) {
        const k = 1 - i / steps;
        frames.push({ transform: i === steps ? 'translate(0,0)' : `translate(${rand(-px, px) * k}px, ${rand(-px, px) * k}px)` });
    }
    root.animate(frames, { duration: ms, easing: 'linear' });
}

let sparksInstalled = false;
/** A small spark on every press anywhere on the page. */
export function installClickSparks(): void {
    if (sparksInstalled || typeof document === 'undefined') return;
    sparksInstalled = true;
    document.addEventListener('pointerdown', (e) => boom(e.clientX, e.clientY, 0.22), { passive: true });
}
