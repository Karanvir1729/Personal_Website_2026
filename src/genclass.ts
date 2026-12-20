// The page's GenClass runtime. Imported first in main.tsx so it is installed before anything fetches.
import './genclass.config';
import runtime, { GenClass } from '@genclass/runtime/auto';

export const rt = runtime;

// The console lines GenClass prints say `GenClass.runtime.explain("d8")`: make that work in this page's console.
(globalThis as { GenClass?: unknown }).GenClass ??= GenClass;
