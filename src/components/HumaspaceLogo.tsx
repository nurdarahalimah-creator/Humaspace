import React from 'react';

export const OFFICIAL_LOGO_MARK_SRC = '/assets/aistudio/logo_humaspace_mark.png';

interface HumaspaceLogoProps {
  variant?: 'login' | 'sidebar' | 'header' | 'mobile';
  showWordmark?: boolean;
  invertedWordmark?: boolean;
  className?: string;
}

/**
 * Official HUMASPACE logo renderer using the transparent extracted mark
 * directly from the uploaded official logo, preserving exact proportions
 * without any dark/black background container.
 */
export const HumaspaceLogo: React.FC<HumaspaceLogoProps> = ({
  variant = 'sidebar',
  showWordmark = true,
  invertedWordmark = false,
  className = '',
}) => {
  if (variant === 'login') {
    return (
      <div className={`inline-flex flex-col items-center gap-3 select-none ${className}`}>
        <img
          src={OFFICIAL_LOGO_MARK_SRC}
          alt="Logo Resmi HUMASPACE"
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_14px_28px_rgba(91,61,245,0.28)]"
          draggable={false}
        />
        {showWordmark && (
          <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
            <span className={invertedWordmark ? 'text-white' : 'text-[#0B1026]'}>HUMA</span>
            <span className="bg-gradient-to-r from-[#5B3DF5] to-[#3B82F6] bg-clip-text text-transparent">
              SPACE
            </span>
          </span>
        )}
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className={`w-full py-2 flex flex-col items-center gap-2 select-none ${className}`}>
        <img
          src={OFFICIAL_LOGO_MARK_SRC}
          alt="Logo Resmi HUMASPACE"
          className="w-16 h-16 object-contain drop-shadow-[0_10px_20px_rgba(91,61,245,0.24)]"
          draggable={false}
        />
        {showWordmark && (
          <span className="font-display text-lg font-extrabold tracking-tight leading-none">
            <span className="text-[#0B1026]">HUMA</span>
            <span className="bg-gradient-to-r from-[#5B3DF5] to-[#3B82F6] bg-clip-text text-transparent">
              SPACE
            </span>
          </span>
        )}
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <div className={`inline-flex items-center shrink-0 select-none ${className}`}>
        <img
          src={OFFICIAL_LOGO_MARK_SRC}
          alt="Logo Resmi HUMASPACE"
          className="h-8 w-8 object-contain drop-shadow-[0_4px_10px_rgba(91,61,245,0.22)]"
          draggable={false}
        />
      </div>
    );
  }

  // variant === 'header'
  return (
    <div className={`inline-flex items-center shrink-0 select-none ${className}`}>
      <img
        src={OFFICIAL_LOGO_MARK_SRC}
        alt="Logo Resmi HUMASPACE"
        className="h-9 w-9 object-contain drop-shadow-[0_6px_12px_rgba(91,61,245,0.22)]"
        draggable={false}
      />
    </div>
  );
};
