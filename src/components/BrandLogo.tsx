import React from 'react';
import { Compass } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const iconBox =
    size === 'lg'
      ? 'w-14 h-14 rounded-2xl'
      : size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : 'w-10 h-10 rounded-xl';

  const iconSize = size === 'lg' ? 28 : size === 'sm' ? 18 : 22;

  const textSize =
    size === 'lg'
      ? 'text-2xl'
      : size === 'sm'
      ? 'text-base'
      : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <div
        className={`${iconBox} bg-[#2563EB] text-white flex items-center justify-center shadow-sm shadow-blue-600/20 relative`}
        aria-hidden="true"
      >
        <Compass size={iconSize} strokeWidth={2.2} />
        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-sm bg-[#10B981] border-2 border-white" />
      </div>
      <span
        className={`${textSize} font-display font-bold tracking-tight text-slate-900 whitespace-nowrap`}
      >
        Temu<span className="text-[#2563EB]">Kampus</span>
      </span>
    </div>
  );
};
