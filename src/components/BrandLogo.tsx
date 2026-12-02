import React from 'react';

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

  const textSize =
    size === 'lg'
      ? 'text-2xl'
      : size === 'sm'
      ? 'text-base'
      : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <div
        className={`${iconBox} overflow-hidden shadow-sm ring-1 ring-emerald-900/15 bg-[#163D2D] shrink-0`}
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/image_e0c37241.png"
          alt=""
          className="w-full h-full object-cover scale-[1.18]"
        />
      </div>
      <span
        className={`${textSize} font-display font-bold tracking-tight text-[#163D2D] whitespace-nowrap`}
      >
        Temu<span className="text-[#2563EB]">Kampus</span>
      </span>
    </div>
  );
};
