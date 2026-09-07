import { create } from 'zustand';

export interface WindowState {
    id: string;
    appId: string;
    title: string;
    icon?: React.ReactNode | string; // Lucide icon or string URL
    component: React.ReactNode;
    isMinimized: boolean;
    isMaximized: boolean;
    zIndex: number;
    position?: { x: number; y: number };
    size?: { width: number; height: number };
}

// Core interface defining OS state and action methods
interface OSState {
    windows: WindowState[];
    activeWindowId: string | null;
    nextZIndex: number;

    launchApp: (appId: string, component: React.ReactNode, options?: Partial<WindowState>) => void;
    closeWindow: (id: string) => void;
    minimizeWindow: (id: string) => void;
    maximizeWindow: (id: string) => void;
    restoreWindow: (id: string) => void;
    focusWindow: (id: string) => void;
}

/** Height of the taskbar strip at the bottom of the desktop. */
const TASKBAR_HEIGHT = 48;
/** Breathing room kept between a window and the edge of the viewport. */
const VIEWPORT_MARGIN = 16;
const MIN_WIDTH = 320;
const MIN_HEIGHT = 240;

/**
 * Fits a requested window size inside the current viewport and centres it,
 * cascading slightly for each window already open so they do not stack exactly.
 * Guarantees x/y >= 0 and that the window never extends past the taskbar.
 */
export const fitWindow = (
    requested: { width: number; height: number },
    openCount: number
): { size: { width: number; height: number }; position: { x: number; y: number } } => {
    const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth;
    const viewportHeight = typeof window === 'undefined' ? 800 : window.innerHeight;

    const availableWidth = viewportWidth - VIEWPORT_MARGIN * 2;
    const availableHeight = viewportHeight - TASKBAR_HEIGHT - VIEWPORT_MARGIN * 2;

    const width = Math.max(Math.min(requested.width, availableWidth), Math.min(MIN_WIDTH, availableWidth));
    const height = Math.max(Math.min(requested.height, availableHeight), Math.min(MIN_HEIGHT, availableHeight));

    // Cascade a little so consecutive windows stay distinguishable, then clamp.
    const cascade = Math.min(openCount, 5) * 24;
    const maxX = Math.max(0, viewportWidth - width);
    const maxY = Math.max(0, viewportHeight - TASKBAR_HEIGHT - height);

    const x = Math.min(Math.max(0, Math.round((viewportWidth - width) / 2) + cascade), maxX);
    const y = Math.min(Math.max(0, Math.round((viewportHeight - TASKBAR_HEIGHT - height) / 2) + cascade), maxY);

    return { size: { width: Math.round(width), height: Math.round(height) }, position: { x, y } };
};

export const useOSStore = create<OSState>((set, get) => ({
    windows: [],
    activeWindowId: null,
    nextZIndex: 100,

    launchApp: (appId, component, options = {}) => {
        // Access current state for launching logic.
        const { windows, nextZIndex } = get();

        // Check if window already exists
        const existingWindow = windows.find((w) => w.id === appId);
        if (existingWindow) {
            // Prevents launching duplicate windows for singletons.
            get().focusWindow(appId);
            return;
        }

        const id = appId; // Use appId as the unique ID for the window
        // Always centre and clamp to the viewport so nothing opens off-screen.
        const { size, position } = fitWindow(options.size || { width: 600, height: 400 }, windows.length);
        const newWindow: WindowState = {
            id,
            appId,
            title: options.title || appId,
            icon: options.icon,
            component,
            isMinimized: false,
            isMaximized: false,
            zIndex: nextZIndex + 1,
            ...options,
            position,
            size,
        };

        set({
            windows: [...windows, newWindow],
            activeWindowId: id,
            nextZIndex: nextZIndex + 1,
        });
    },

    closeWindow: (id) => {
        set((state) => ({
            windows: state.windows.filter((w) => w.id !== id),
            activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
        }));
    },

    minimizeWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) => w.id === id ? { ...w, isMinimized: true } : w),
            activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
        }));
    },

    maximizeWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w),
            // Focus when maximizing
            activeWindowId: id,
            nextZIndex: state.nextZIndex + 1,
        }));
    },

    restoreWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) => w.id === id ? { ...w, isMinimized: false } : w),
            activeWindowId: id,
            nextZIndex: state.nextZIndex + 1,
        }));
    },

    focusWindow: (id) => {
        set((state) => {
            if (state.activeWindowId === id) return state; // Already focused

            const maxZ = Math.max(...state.windows.map(w => w.zIndex), state.nextZIndex);
            return {
                activeWindowId: id,
                windows: state.windows.map(w => w.id === id ? { ...w, zIndex: maxZ + 1 } : w),
                nextZIndex: maxZ + 2,
            };
        });
    },
}));
