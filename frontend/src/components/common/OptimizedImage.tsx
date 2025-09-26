import React, { useState, useRef, useEffect } from 'react';
import { Image, Skeleton, Alert } from '@mantine/core';
import { IconPhoto, IconPhotoOff } from '@tabler/icons-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  placeholder?: string;
  fallback?: string;
  lazy?: boolean;
  quality?: number;
  sizes?: string;
  onLoad?: () => void;
  onError?: () => void;
  radius?: string | number;
  fit?: 'contain' | 'cover' | 'fill' | 'scale-down';
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className,
  placeholder,
  fallback = '/placeholder-image.jpg',
  lazy = true,
  quality = 80,
  sizes,
  onLoad,
  onError,
  radius = 'md',
  fit = 'cover',
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(!lazy);
  const [imageSrc, setImageSrc] = useState<string>('');
  const imgRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || isInView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before the image comes into view
        threshold: 0.1,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [lazy, isInView]);

  // Set image source when in view
  useEffect(() => {
    if (isInView && src) {
      setImageSrc(src);
    }
  }, [isInView, src]);

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
    if (fallback && imageSrc !== fallback) {
      setImageSrc(fallback);
      setHasError(false);
    } else {
      onError?.();
    }
  };

  const imageStyle = {
    width: width || '100%',
    height: height || 'auto',
  };

  // Show skeleton while loading or not in view
  if (isLoading || (!isInView && lazy)) {
    return (
      <div ref={imgRef} style={imageStyle} className={className}>
        <Skeleton
          height={height || 200}
          radius={radius}
          className="flex items-center justify-center"
        >
          <IconPhoto size={32} className="text-gray-400" />
        </Skeleton>
      </div>
    );
  }

  // Show error state
  if (hasError && imageSrc === fallback) {
    return (
      <div 
        ref={imgRef} 
        style={imageStyle} 
        className={`${className} flex items-center justify-center bg-gray-100 rounded-md`}
      >
        <div className="text-center text-gray-500">
          <IconPhotoOff size={32} className="mx-auto mb-2" />
          <span className="text-sm">Image not available</span>
        </div>
      </div>
    );
  }

  return (
    <div ref={imgRef} style={imageStyle} className={className}>
      <Image
        src={imageSrc}
        alt={alt}
        width={width}
        height={height}
        radius={radius}
        fit={fit}
        onLoad={handleLoad}
        onError={handleError}
        placeholder={
          placeholder ? (
            <Image src={placeholder} alt="" />
          ) : (
            <Skeleton height={height || 200} />
          )
        }
        {...props}
      />
    </div>
  );
};

export default OptimizedImage;