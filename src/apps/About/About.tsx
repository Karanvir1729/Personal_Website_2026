import React from 'react';
import content from '../../data/content.json';

const A: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 hover:text-blue-300 transition-colors"
    >
        {children}
    </a>
);

export const About: React.FC = () => {
    const links = content.profile.links;

    return (
        <div className="h-full bg-[#1e1e2e] text-[#cdd6f4] p-8 overflow-auto custom-scrollbar flex flex-col gap-6 items-center text-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white shadow-xl mb-4">
                {content.profile.name.charAt(0)}
            </div>

            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                {content.profile.name}
            </h1>

            <p className="text-xl text-white/80 max-w-lg">
                {content.profile.headline}
            </p>

            <div className="bg-white/5 rounded-xl p-6 max-w-2xl text-left border border-white/10 mt-4 space-y-4">
                <p className="leading-relaxed text-white/70">
                    I go by <strong className="text-white">Karan</strong>. I graduated from the University of Toronto in April 2026
                    with an Honours BSc, Computer Science Specialist with a minor in Mathematics, and I now build GenClass full
                    time.
                </p>
                <p className="leading-relaxed text-white/70">
                    I'm the co-founder and CEO of <strong className="text-white">GenClass</strong> (
                    <A href={links.genclass}>genclass.dev</A>, <A href={links.genclass_repo}>code on GitHub</A>), an
                    open-source runtime for web apps that reports the bugs that raise no error: a stale response that lands
                    over newer data, a double submit, a race condition. A small model runs in the browser, on WebGPU or WASM,
                    and every report comes with its evidence. By default it only reports and never changes a request. It also
                    gives coding agents an MCP server to replay a race and prove the fix, and a GitHub App that reviews pull
                    requests. I build it with my brother Mehar Khanna. One command to try it:{' '}
                    <code className="bg-black/40 px-1.5 py-0.5 rounded text-green-400">npx genclass</code>.
                </p>
                <p className="leading-relaxed text-white/70">
                    GenClass came out of <strong className="text-white">Daybot Solutions</strong>, the company we started
                    first, where one runtime bug hit every store at once. <strong className="text-white">Daybot</strong> (
                    <A href={links.daybot_company}>daybotai.com</A>, <A href={links.daybot}>daybot.ca</A>), an AI store
                    builder: a merchant describes a niche and Daybot generates a checkout-ready storefront with a
                    supplier-backed catalog, Stripe checkout, SEO pages, custom domains, orders and payouts. I started it with
                    Mehar and we ran it full time from May 2026. I owned the architecture,
                    commerce logic, integrations, analytics, deployment and customer feedback: FastAPI, React, one Expo
                    codebase shipping iOS and Android, and a Cloudflare D1 schema as the single source of truth. The{' '}
                    <A href={links.appstore_daybot}>Daybot iOS app</A> went live on the App Store in August 2026.
                </p>
                <p className="leading-relaxed text-white/70">
                    In its first two months Daybot had 124 users launch 154 stores, and it has done US$7K+ in revenue so far,
                    all organic with nothing spent on paid acquisition. That includes a US$2.1K enterprise implementation for
                    the YouTuber Franklin AI, who then{' '}
                    <A href={links.daybot_review}>reviewed Daybot on YouTube</A>, and Polar Parts, a store Daybot generated
                    that has since sold US$1.6K+ of product. Along the way: diligence with N49P, a PearX sync with Pear VC, and
                    an invitation to Entrepreneur First Selection Day in San Francisco in August 2026.
                </p>
                <p className="leading-relaxed text-white/70">
                    The second product is <strong className="text-white">RacketIQ</strong>, AI match analysis for racquet
                    sports. It went from nothing to TestFlight in nine days, converted 10 paid subscriptions in a squash club
                    pilot, and measures 97.9% player identification accuracy on 379 hand-labelled samples. The scoring pipeline
                    is ported to Swift so a phone can referee a live match with no server at all.
                </p>
                <p className="leading-relaxed text-white/70">
                    Before that I spent 16 months at <strong className="text-white">IPPINKA</strong> as an ML engineer and
                    e-commerce architect, running event-driven inventory sync across 5,000+ SKUs, demand forecasting that lifted
                    inventory turnover 23%, semantic product search, and a{' '}
                    <A href="https://github.com/Karanvir1729/scip/blob/master/D__Build_PO__Technical_Documentation.pdf">
                        purchase-order optimizer
                    </A>{' '}
                    built on SCIP and CPLEX. Earlier, at <strong className="text-white">KPMG</strong>, I built LLM assistants for
                    data-governance workflows and wrote the playbook I then presented to 50+ enterprise clients.
                </p>
                <p className="leading-relaxed text-white/70">
                    On the side I ship a lot: <A href={links.tarazoo}>Tarazoo</A> won Hack the North 2025 and became a real
                    inventory-optimization SaaS,{' '}
                    <A href={links.appstore_ninja}>Ninja Knife Dodge</A> is a Godot arcade game on the App Store,{' '}
                    <A href={links.racquetai}>RacquetAI</A> scores racquet-sport matches from video, and{' '}
                    <A href={links.codexa}>Codexa Voice</A> lets you drive a coding agent over a phone call. I've also written a{' '}
                    <A href="https://github.com/Karanvir1729/MatriodResearch/blob/main/matroidReserchPaper.pdf">
                        research paper in matroid theory
                    </A>{' '}
                    and a draft paper on running a 27B-parameter model on a 4 GB Raspberry Pi.
                </p>
                <p className="leading-relaxed text-white/70">
                    Most of that work is done alongside coding agents: I run several at once and treat the job as setting
                    constraints, schemas and safety rails rather than typing every line. Open the{' '}
                    <strong className="text-white">Ship Log</strong> app if you want the receipts.
                </p>
            </div>

            <div
                className="grid gap-4 w-full max-w-2xl mt-4"
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}
            >
                <div className="bg-white/5 p-4 rounded-lg">
                    <h3 className="font-bold text-white mb-2">Education</h3>
                    <p className="text-sm text-white/60">{content.education[0].school}</p>
                    <p className="text-sm text-white/60">{content.education[0].degree}</p>
                    <p className="text-xs text-white/40 mt-1">{content.education[0].graduation} · CGPA 3.7 · Dean's List</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                    <h3 className="font-bold text-white mb-2">Contact</h3>
                    <p className="text-sm text-white/60">{content.profile.email}</p>
                    <div className="flex gap-4 justify-center mt-3">
                        <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a>
                        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn</a>
                        <a href={links.x} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">X</a>
                        <a href={links.genclass} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GenClass</a>
                    </div>
                </div>
            </div>
        </div>
    );
};
