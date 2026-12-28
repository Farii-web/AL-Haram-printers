import React, { useState } from 'react';
import { Printer } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  imagePosition?: string;
  imageScale?: number;
  loading?: 'lazy' | 'eager';
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  className = '',
  imagePosition = 'center center',
  imageScale = 1,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-sky-50 to-pink-50 text-slate-500 p-6 text-center ${className}`}
      >
        <Printer className="w-8 h-8 mb-2 text-slate-400" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-600 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{
        objectPosition: imagePosition,
        transform: imageScale !== 1 ? `scale(${imageScale})` : undefined,
      }}
      className={`object-cover transition-transform duration-500 ease-out ${className}`}
    />
  );
};
