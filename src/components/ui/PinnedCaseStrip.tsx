import * as React from 'react';
import { ChevronDown, ChevronUp, Clock, AlertTriangle, ArrowRight } from 'lucide-react';

export interface PinnedCaseStripProps {
  caseAlias: string;
  severityLabel: string;
  severityLevel?: 'critical' | 'watch' | 'stable';
  etaMinutes: number;
  nextStep: string;
  allergies?: string[];
  bayStatus?: string;
  className?: string;
}

/**
 * I2 — Pinned Case Strip
 * Fixed safety-critical top bar for crew & doctor screens.
 * Keeps severity, ETA, identity, allergies, and next step visible without any gesture.
 * Tap to expand inline (no drawer covering screen).
 */
export const PinnedCaseStrip: React.FC<PinnedCaseStripProps> = ({
  caseAlias,
  severityLabel,
  severityLevel = 'critical',
  etaMinutes,
  nextStep,
  allergies = [],
  bayStatus,
  className = '',
}) => {
  const [expanded, setExpanded] = React.useState(false);

  const badgeStyles =
    severityLevel === 'critical'
      ? 'bg-[#F43F5E] text-white'
      : severityLevel === 'watch'
      ? 'bg-[#F59E0B] text-[#0F172A]'
      : 'bg-[#10B981] text-white';

  return (
    <div
      className={`w-full rounded-[24px] bg-[#27272A]/95 dark:bg-[#0B0F17]/95 text-[#F8FAFC] border border-white/15 backdrop-blur-2xl shadow-[0_12px_28px_-6px_rgba(15,23,42,0.25)] overflow-hidden transition-all ${className}`}
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 flex items-center gap-1 ${badgeStyles}`}
          >
            <AlertTriangle className="w-3 h-3" />
            <span>{severityLabel}</span>
          </span>
          <span className="text-sm font-bold truncate">{caseAlias}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="px-2.5 py-1 rounded-full bg-[#D4F933] text-[#0F172A] font-mono text-xs font-extrabold flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span className="tabular-nums">{etaMinutes} min</span>
          </span>
          <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-slate-300">
            <ArrowRight className="w-3.5 h-3.5 text-[#F67868]" />
            <span>{nextStep}</span>
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>

      {/* Inline Accordion Expansion (I8) */}
      {expanded && (
        <div className="px-4 pb-3 pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Next Action</span>
              <span className="font-bold text-white">{nextStep}</span>
            </div>
            {allergies.length > 0 && (
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#F43F5E] block">Allergies</span>
                <span className="font-bold text-rose-200">{allergies.join(', ')}</span>
              </div>
            )}
            {bayStatus && (
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Bay State</span>
                <span className="font-bold text-[#10B981]">{bayStatus}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PinnedCaseStrip;
