import * as React from 'react';

export interface HoldConfirmButtonProps {
  label: string;
  holdMs?: number;
  onConfirm: () => void;
  variant?: 'danger' | 'obsidian';
  className?: string;
}

/**
 * I4 — Hold-to-Confirm (1s fill ring) with accessible single-tap confirm fallback
 */
export const HoldConfirmButton: React.FC<HoldConfirmButtonProps> = ({
  label,
  holdMs = 1000,
  onConfirm,
  variant = 'danger',
  className = '',
}) => {
  const [progress, setProgress] = React.useState(0);
  const [needsTapConfirm, setNeedsTapConfirm] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const startRef = React.useRef<number>(0);

  const stopHold = () => {
    if (timerRef.current !== null) {
      cancelAnimationFrame(timerRef.current);
      timerRef.current = null;
    }
    setProgress(0);
  };

  const startHold = () => {
    startRef.current = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / holdMs);
      setProgress(pct);
      if (pct >= 1) {
        stopHold();
        onConfirm();
      } else {
        timerRef.current = requestAnimationFrame(tick);
      }
    };
    timerRef.current = requestAnimationFrame(tick);
  };

  const bg =
    variant === 'danger'
      ? 'bg-[#F43F5E] text-white'
      : 'bg-[#0B0F17] text-white';

  const r = 10;
  const c = 2 * Math.PI * r;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onPointerDown={startHold}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onClick={() => {
          if (needsTapConfirm) {
            setNeedsTapConfirm(false);
            onConfirm();
          } else {
            setNeedsTapConfirm(true);
            setTimeout(() => setNeedsTapConfirm(false), 3000);
          }
        }}
        className={`h-12 px-5 rounded-full font-bold text-xs flex items-center gap-2.5 select-none transition-transform active:scale-[0.97] ${bg}`}
      >
        <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" />
          <circle
            cx="12"
            cy="12"
            r={r}
            fill="none"
            stroke="#D4F933"
            strokeWidth="2.5"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - progress)}
          />
        </svg>
        <span>{needsTapConfirm ? 'Tap again to confirm' : `${label} (Hold 1s)`}</span>
      </button>
    </div>
  );
};

export default HoldConfirmButton;
