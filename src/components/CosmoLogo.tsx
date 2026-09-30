import React from 'react';

interface CosmoLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const CosmoLogo: React.FC<CosmoLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  const sizeMap = {
    sm: { icon: 32, textTitle: 'text-sm', textSub: 'text-[9px]' },
    md: { icon: 44, textTitle: 'text-base', textSub: 'text-[10px]' },
    lg: { icon: 64, textTitle: 'text-xl', textSub: 'text-xs' },
    xl: { icon: 96, textTitle: 'text-3xl', textSub: 'text-sm' },
  };

  const current = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Golden Fox / Wolf Crest Icon */}
      <div
        className="relative flex items-center justify-center flex-shrink-0"
        style={{ width: current.icon, height: current.icon }}
      >
        {/* Soft gold radial backglow */}
        <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-md pointer-events-none" />

        <img
          src="/assets/logo.png"
          alt="Cosmo Nova Tech"
          className="relative w-full h-full object-contain drop-shadow-[0_2px_10px_rgba(217,162,60,0.4)]"
          width={current.icon}
          height={current.icon}
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col">
          <span
            className={`font-semibold tracking-[0.2em] uppercase font-['Cinzel',serif] leading-tight ${current.textTitle} gold-gradient-text drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]`}
            data-pt="Cosmo Nova"
            data-en="Cosmo Nova"
            data-es="Cosmo Nova"
          >
            Cosmo Nova
          </span>
          <span
            className={`font-mono tracking-[0.35em] uppercase text-amber-300/80 font-bold ${current.textSub}`}
            data-pt="Tech"
            data-en="Tech"
            data-es="Tech"
          >
            Tech
          </span>
        </div>
      )}
    </div>
  );
};
