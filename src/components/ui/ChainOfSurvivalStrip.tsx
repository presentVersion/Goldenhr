import * as React from 'react';
import { PhoneCall, HeartPulse, Zap, Ambulance, Hospital, BarChart3 } from 'lucide-react';

export interface ChainOfSurvivalStripProps {
  activeLink: 1 | 2 | 3 | 4 | 5 | 6;
  onSelectLink?: (link: 1 | 2 | 3 | 4 | 5 | 6) => void;
  className?: string;
}

const LINKS = [
  { id: 1 as const, label: '1. Recognition', icon: PhoneCall },
  { id: 2 as const, label: '2. Early CPR', icon: HeartPulse },
  { id: 3 as const, label: '3. Early Defib', icon: Zap },
  { id: 4 as const, label: '4. Transport', icon: Ambulance },
  { id: 5 as const, label: '5. Hospital', icon: Hospital },
  { id: 6 as const, label: '6. Recovery', icon: BarChart3 },
];

/**
 * Chain-of-Survival 6-link progress strip (01_BLUEPRINT.md & 00_DECISIONS.md)
 * Mobile-first horizontal strip with >= 48px touch targets.
 */
export const ChainOfSurvivalStrip: React.FC<ChainOfSurvivalStripProps> = ({
  activeLink,
  onSelectLink,
  className = '',
}) => {
  return (
    <div
      className={`w-full rounded-[24px] bg-white/85 dark:bg-[#27272A]/88 backdrop-blur-2xl border border-white/75 dark:border-white/14 p-2 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)] overflow-x-auto ${className}`}
    >
      <div className="flex items-center gap-1.5 min-w-max">
        {LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = link.id === activeLink;
          const isPast = link.id < activeLink;

          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onSelectLink?.(link.id)}
              className={`min-h-[48px] px-3.5 rounded-full flex items-center gap-2 text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#0B0F17] text-white shadow-md'
                  : isPast
                  ? 'bg-[#D4F933] text-[#0F172A]'
                  : 'bg-slate-950/5 dark:bg-white/5 text-[#475569] dark:text-slate-300'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{link.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ChainOfSurvivalStrip;
