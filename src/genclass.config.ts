// GenClass configuration, read by @genclass/runtime/auto (imported right after this file in genclass.ts).
// guard: GenClass may act when its model is sure, with small reversible actions. The Bug Lab app switches between
// watching (observe) and fixing (guard) so a visitor can see both. telemetry is off: the lab's bugs are planted on
// purpose and should not be counted anywhere. The model is fetched as soon as the page loads so the lab is ready.
// autoState is off so GenClass tracks only the lab's own state (one atom, one guarded value), not this site's React
// internals. policy.thresholds.guard lowers the bar for acting in guard mode: the shipped default is stricter and
// acts less often, and the lab says so next to its Fix switch.
(globalThis as { GENCLASS_CONFIG?: unknown }).GENCLASS_CONFIG = {
    mode: 'guard',
    telemetry: false,
    model: { preload: 'eager' },
    autoState: false,
    policy: { thresholds: { guard: 1 } },
};
