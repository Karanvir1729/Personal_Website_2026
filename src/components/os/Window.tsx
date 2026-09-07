//Window.tsx
import React, { useRef, useState } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';
import type { WindowState } from '../../store/useOSStore';
import { useIsMobile } from '../../hooks/useMobile';
import clsx from 'clsx';

interface WindowProps {
    window: WindowState;
}

export const Window: React.FC<WindowProps> = ({ window }) => {
    const { closeWindow, minimizeWindow, maximizeWindow, focusWindow } = useOSStore();
    const isMobile = useIsMobile();
    const dragControls = useDragControls();
    const [isResizing, setIsResizing] = useState(false);
    const startPos = useRef<{ x: number, y: number } | null>(null);
    const startSize = useRef<{ width: number, height: number } | null>(null);

    // Local size state (synced with store initial, but managed locally for performance during resize)
    const [size, setSize] = useState(window.size || { width: 600, height: 400 });

    // On mobile, always fullscreen
    const isFullscreen = isMobile || window.isMaximized;

    // Sync if store updates (e.g. restore from maximize)
    // Logic for maximize is handled by Framer Motion layout animations usually, or explicit styles.
    // If maximized, we override style.

    const handleMouseDown = () => {
        focusWindow(window.id);
    };

    // Simple resize handler (bottom-right corner)
    const handleResizeStart = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsResizing(true);
        startPos.current = { x: e.clientX, y: e.clientY };
        startSize.current = { ...size };

        const handleMouseMove = (moveEvent: MouseEvent) => {
            if (!startPos.current || !startSize.current) return;
            const invalid = moveEvent.clientX === 0 && moveEvent.clientY === 0; // sometimes happen on release
            if (invalid) return;

            const deltaX = moveEvent.clientX - startPos.current.x;
            const deltaY = moveEvent.clientY - startPos.current.y;

            setSize({
                width: Math.max(300, startSize.current.width + deltaX),
                height: Math.max(200, startSize.current.height + deltaY),
            });
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    if (window.isMinimized) return null;

    // Width/height live in `style`, not in `animate`, so the frame has its final
    // size on the very first painted frame. Animating them made the content lay
    // out at full viewport width for a moment before snapping into the window.
    const frameWidth = isFullscreen ? '100%' : size.width;
    const frameHeight = isFullscreen ? (isMobile ? 'calc(100% - 48px)' : '100%') : size.height;
    const frameX = isFullscreen ? 0 : window.position?.x ?? 0;
    const frameY = isFullscreen ? 0 : window.position?.y ?? 0;

    return (
        <motion.div
            initial={{ scale: 0.96, opacity: 0, x: frameX, y: frameY }}
            animate={{
                scale: 1,
                opacity: 1,
                x: frameX,
                y: frameY,
            }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            style={{
                position: 'absolute',
                zIndex: window.zIndex,
                width: frameWidth,
                height: frameHeight,
            }}
            drag={!isFullscreen}
            dragListener={false}
            dragControls={dragControls}
            dragMomentum={false}
            onDragStart={() => focusWindow(window.id)}
            onMouseDown={handleMouseDown}
            className={clsx(
                "flex flex-col bg-os-bg/90 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl overflow-hidden",
                isFullscreen && "rounded-none border-0",
                isResizing && "cursor-se-resize select-none"
            )}
        >
            {/* Title Bar */}
            <div
                className="h-10 bg-white/5 flex items-center justify-between px-3 select-none cursor-default touch-none"
                onDoubleClick={() => maximizeWindow(window.id)}
                onPointerDown={(e) => {
                    if (!isFullscreen) dragControls.start(e);
                }}
            >
                <div className="flex items-center gap-2">
                    {/* If we had an icon component, render it here */}
                    <span className="text-white/80 font-medium text-sm flex items-center gap-2">
                        {typeof window.icon === 'string' ? (
                            <img src={window.icon} className="w-4 h-4" alt="icon" />
                        ) : (
                            window.icon
                        )}
                        {window.title}
                    </span>
                </div>

                <div className="flex items-center gap-2" onMouseDown={(e) => e.stopPropagation()}>
                    {!isMobile && (
                        <>
                            <button onClick={() => minimizeWindow(window.id)} className="p-1 hover:bg-white/10 rounded group">
                                <Minus size={14} className="text-white/70 group-hover:text-white" />
                            </button>
                            <button onClick={() => maximizeWindow(window.id)} className="p-1 hover:bg-white/10 rounded group">
                                {window.isMaximized ? <Square size={12} className="text-white/70 group-hover:text-white" /> : <Maximize2 size={12} className="text-white/70 group-hover:text-white" />}
                            </button>
                        </>
                    )}
                    <button onClick={() => closeWindow(window.id)} className="p-1 hover:bg-red-500/80 rounded group transition-colors">
                        <X size={14} className="text-white/70 group-hover:text-white" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto relative">
                {window.component}

                {/* Interaction blocker overlay when not focused to prevent iframe/input stealing focus issues during drag (optional) 
            But simplified: just check zIndex or isFocused
        */}
            </div>

            {/* Resize Handle - hidden on mobile */}
            {!isFullscreen && (
                <div
                    className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-50 hover:bg-white/10"
                    onMouseDown={handleResizeStart}
                />
            )}
        </motion.div>
    );
};
