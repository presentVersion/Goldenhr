import React from 'react';

export interface MivoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  concaveArch?: 'top' | 'bottom' | 'both' | 'none';
  waveArch?: 'top' | 'bottom' | 'both' | 'none';
  variant?: 'light' | 'obsidian' | 'radiant';
  dotMatrix?: boolean;
}

export const MivoCard: React.FC<MivoCardProps> = ({
  children,
  concaveArch,
  waveArch,
  variant = 'light',
  dotMatrix = false,
  className = '',
  ...props
}) => {
  const effectiveArch = waveArch || concaveArch || 'none';
  const isObsidian = variant === 'obsidian';
  const isRadiant = variant === 'radiant';

  return (
    <div
      className={`relative overflow-hidden transition-all ${
        isObsidian
          ? 'rounded-[28px] bg-[#27272A]/95 dark:bg-[#0B0F17]/95 text-[#F8FAFC] border border-white/15 shadow-[0_24px_56px_-12px_rgba(15,23,42,0.35)]'
          : isRadiant
          ? 'rounded-[24px] bg-gradient-to-br from-white/95 via-[#FBE8E1]/85 to-[#F8DAD6]/75 dark:from-[#27272A]/95 dark:via-[#3f1d28]/50 dark:to-[#0B0F17]/95 text-[#0F172A] dark:text-[#F8FAFC] border border-white/80 dark:border-white/12 shadow-[0_12px_28px_-6px_rgba(244,63,94,0.14)]'
          : 'rounded-[24px] bg-white/85 dark:bg-[#27272A]/88 text-[#0F172A] dark:text-[#F8FAFC] border border-white/75 dark:border-white/12 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)]'
      } backdrop-blur-2xl ${className}`}
      {...props}
    >
      {/* Top Concave Scallop Arch (Mivo Signature) */}
      {(effectiveArch === 'top' || effectiveArch === 'both') && (
        <div className="absolute top-0 left-0 right-0 h-6 pointer-events-none z-10 overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 400 24" preserveAspectRatio="none">
            <path d="M 0,0 Q 200,32 400,0 L 400,24 L 0,24 Z" fill="currentColor" className="text-white dark:text-slate-900 opacity-90" />
          </svg>
        </div>
      )}

      {/* Subtle 16px Dot Matrix Grid Texture */}
      {dotMatrix && (
        <div
          className="absolute inset-0 pointer-events-none opacity-25 z-0"
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />
      )}

      {/* Bevel highlights */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 dark:via-white/20 to-transparent pointer-events-none" />
      <div className="absolute inset-0 rounded-[36px] pointer-events-none border border-white/40 dark:border-white/10" />

      {/* Card Content */}
      <div className="relative z-10 w-full">{children}</div>

      {/* Bottom Concave Scallop Arch */}
      {(effectiveArch === 'bottom' || effectiveArch === 'both') && (
        <div className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none z-10 overflow-hidden rotate-180">
          <svg className="w-full h-full" viewBox="0 0 400 24" preserveAspectRatio="none">
            <path d="M 0,0 Q 200,32 400,0 L 400,24 L 0,24 Z" fill="currentColor" className="text-white dark:text-slate-900 opacity-90" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default MivoCard;
