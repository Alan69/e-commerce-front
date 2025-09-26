import React from 'react';
import OptimizedImage from './OptimizedImage';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: {
    mobile?: { width: number; height?: number };
    tablet?: { width: number; height?: number };
    desktop?: { width: number; height?: number };
  };
  aspectRatio?: 'square' | '4:3' | '16:9' | '3:2' | 'auto';
  lazy?: boolean;
  quality?: number;
  onLoad?: () => void;
  onError?: () => void;
}

const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  className = '',
  sizes = {
    mobile: { width: 300 },
    tablet: { width: 600 },
    desktop: { width: 800 },
  },
  aspectRatio = 'auto',
  lazy = true,
  quality = 80,
  onLoad,
  onError,
}) => {
  // Generate srcSet for different screen sizes
  const generateSrcSet = (baseSrc: string) => {
    const srcSet = [];
    
    if (sizes.mobile) {
      srcSet.push(`${baseSrc} ${sizes.mobile.width}w`);
    }
    if (sizes.tablet) {
      srcSet.push(`${baseSrc} ${sizes.tablet.width}w`);
    }
    if (sizes.desktop) {
      srcSet.push(`${baseSrc} ${sizes.desktop.width}w`);
    }
    
    return srcSet.join(', ');
  };

  // Generate sizes attribute for responsive images
  const generateSizes = () => {
    const sizeQueries = [];
    
    if (sizes.mobile) {
      sizeQueries.push(`(max-width: 768px) ${sizes.mobile.width}px`);
    }
    if (sizes.tablet) {
      sizeQueries.push(`(max-width: 1024px) ${sizes.tablet.width}px`);
    }
    if (sizes.desktop) {
      sizeQueries.push(`${sizes.desktop?.width || 800}px`);
    }
    
    return sizeQueries.join(', ');
  };

  // Get aspect ratio class
  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case 'square':
        return 'aspect-square';
      case '4:3':
        return 'aspect-[4/3]';
      case '16:9':
        return 'aspect-video';
      case '3:2':
        return 'aspect-[3/2]';
      default:
        return '';
    }
  };

  const aspectRatioClass = getAspectRatioClass();
  const combinedClassName = `${className} ${aspectRatioClass}`.trim();

  return (
    <OptimizedImage
      src={src}
      alt={alt}
      className={combinedClassName}
      lazy={lazy}
      quality={quality}
      sizes={generateSizes()}
      onLoad={onLoad}
      onError={onError}
      width="100%"
      height={aspectRatio !== 'auto' ? '100%' : undefined}
    />
  );
};

export default ResponsiveImage;