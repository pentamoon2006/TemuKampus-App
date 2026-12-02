import React, { useState } from 'react';
import { PackageSearch } from 'lucide-react';

interface ItemImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const ItemImage: React.FC<ItemImageProps> = ({
  src,
  alt,
  className = 'w-full h-auto object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="w-full aspect-[4/3] bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col items-center justify-center p-4 text-center border-b border-slate-100"
        role="img"
        aria-label={alt}
      >
        <PackageSearch className="w-8 h-8 text-[#2563EB]/60 mb-1.5" strokeWidth={1.75} />
        <span className="text-xs font-medium text-slate-600 line-clamp-2 max-w-[160px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
