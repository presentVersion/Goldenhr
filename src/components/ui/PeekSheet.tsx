import * as React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export type PeekSnap = 'peek' | 'half' | 'full';

export interface PeekSheetProps {
  title: string;
  peekSummary: React.ReactNode;
  children: React.ReactNode;
  defaultSnap?: PeekSnap;
  className?: string;
}

/**
 * I1 — Peek Sheet with 3 snap points (peek, half, full)
 * - Draggable ONLY from the top handle so underlying maps pan freely.
 * - Includes single-pointer "Details" fallback button (WCAG 2.5.1).
 * - Converts to a clean side/inline card on desktop (lg:) screens.
 */
export const PeekSheet: React.FC<PeekSheetProps> = ({
  title,
  peekSummary,
  children,
  defaultSnap = 'peek',
  className = '',
}) => {
  const [snap, setSnap] = React.useState<PeekSnap>(defaultSnap);
  const dragStartY = React.useRef<number | null>(null);

  const cycleSnap = () => {
    setSnap((prev) => (prev === 'peek' ? 'half' : prev === 'half' ? 'full' : 'peek'));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartY.current = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartY.current === null) return;
    const dy = e.clientY - dragStartY.current;
    dragStartY.current = null;
    if (dy < -36) {
      setSnap((prev) => (prev === 'peek' ? 'half' : 'full'));
    } else if (dy > 36) {
      setSnap((prev) => (prev === 'full' ? 'half' : 'peek'));
    }
  };

  const heightClass =
    snap === 'peek'
      ? 'max-h-[120px]'
      : snap === 'half'
      ? 'max-h-[340px]'
      : 'max-h-[640px]';

  return (
    <div
      className={`w-full rounded-[24px] lg:rounded-[28px] bg-white/88 dark:bg-[#27272A]/92 backdrop-blur-2xl border border-white/75 dark:border-white/14 shadow-[0_24px_56px_-12px_rgba(15,23,42,0.22)] overflow-hidden transition-all duration-300 ${heightClass} lg:max-h-none ${className}`}
    >
      {/* Handle-only drag zone on mobile */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="w-full pt-2.5 pb-2 px-4 flex flex-col items-center gap-2 cursor-grab active:cursor-grabbing select-none touch-none border-b border-slate-200/60 dark:border-white/10"
      >
        <div className="w-9 h-1 rounded-full bg-slate-300 dark:bg-white/25 lg:hidden" />
        <div className="w-full flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">{title}</h3>
          </div>
          {/* WCAG 2.5.1 Single-pointer fallback button */}
          <button
            type="button"
            onClick={cycleSnap}
            className="lg:hidden px-3 py-1 rounded-full bg-[#0B0F17] text-white text-[11px] font-bold flex items-center gap-1 shrink-0"
          >
            <span>{snap === 'peek' ? 'Details' : snap === 'half' ? 'Expand' : 'Collapse'}</span>
            {snap === 'full' ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Always-visible peek summary */}
      <div className="px-4 py-2.5 text-xs text-[#475569] dark:text-slate-300">{peekSummary}</div>

      {/* Expandable secondary details */}
      <div className={`px-4 pb-4 space-y-3 ${snap === 'peek' ? 'hidden lg:block' : 'block'}`}>
        {children}
      </div>
    </div>
  );
};

export default PeekSheet;
