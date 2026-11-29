import * as React from 'react';

export interface CaseFramedGlowProps {
  tone?: 'critical' | 'watch';
  triggerKey?: string | number;
}

/**
 * M1 — Case Framed Glow
 * Sweeps a 0 -> 0.35 -> 0 grad-cardiac-glow radial band top-to-bottom once, then fades.
 * Strictly pointer-events: none and layered behind text.
 */
export const CaseFramedGlow: React.FC<CaseFramedGlowProps> = ({
  tone = 'critical',
  triggerKey,
}) => {
  const [active, setActive] = React.useState(true);

  React.useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setActive(false);
      return;
    }
    setActive(true);
    const t = setTimeout(() => setActive(false), 1500);
    return () => clearTimeout(t);
  }, [triggerKey]);

  if (!active) return null;

  const color = tone === 'critical' ? 'rgba(244, 63, 94, 0.35)' : 'rgba(245, 158, 11, 0.30)';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <div
        className="w-full h-64 transition-all duration-[900ms] ease-out"
        style={{
          background: `radial-gradient(ellipse at center, ${color} 0%, rgba(244,63,94,0) 70%)`,
          animation: 'caseGlowSweep 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        }}
      />
      <style>{`
        @keyframes caseGlowSweep {
          0% { transform: translateY(-40%); opacity: 0; }
          35% { transform: translateY(20%); opacity: 1; }
          100% { transform: translateY(120%); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default CaseFramedGlow;
