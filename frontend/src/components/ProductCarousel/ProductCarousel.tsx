import React, { useState } from 'react';
import { Carousel } from '@mantine/carousel';
import { Image, ActionIcon, Group } from '@mantine/core';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import '@mantine/carousel/styles.css';
import styles from './ProductCarousel.module.css';

interface ProductCarouselProps {
  images: string[];
  alt?: string;
  autoplay?: boolean;
  height?: number | string;
  className?: string;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({
  images,
  alt = 'Product image',
  autoplay = false,
  height = 280,
  className
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div 
        style={{
          height,
          background: '#f8f9fa',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}
        className={className}
      >
        <Image
          src="https://via.placeholder.com/400x400?text=No+Image"
          alt="No image available"
          style={{ maxWidth: '100%', maxHeight: '100%' }}
        />
      </div>
    );
  }

  if (images.length === 1) {
    return (
      <div 
        style={{
          height,
          background: '#f8f9fa',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          overflow: 'hidden'
        }}
        className={className}
      >
        <Image
          src={images[0]}
          alt={alt}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }}
          className="hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className={`${styles.root} ${className || ''}`} style={{ height }}>
      <Carousel
        slideSize="100%"
        slideGap={0}
        loop
        withIndicators
        withControls
        controlSize={40}
        onSlideChange={setCurrentSlide}
        styles={{
          root: {
            height: '100%'
          },
          slide: {
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f8f9fa'
          },
          control: {
            backgroundColor: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(0,0,0,0.1)',
            color: '#1a1a1a',
            backdropFilter: 'blur(4px)',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,1)',
              transform: 'scale(1.05)'
            }
          },
          controls: {
            opacity: 0,
            transition: 'opacity 0.3s ease'
          },
          indicator: {
            width: 8,
            height: 8,
            backgroundColor: 'rgba(255,255,255,0.6)',
            '&[data-active]': {
              backgroundColor: '#667eea',
              transform: 'scale(1.2)'
            }
          },
          indicators: {
            bottom: 15,
            gap: 8
          }
        }}
        nextControlIcon={<IconChevronRight size={20} />}
        previousControlIcon={<IconChevronLeft size={20} />}
      >
        {images.map((image, index) => (
          <Carousel.Slide key={index}>
            <Image
              src={image}
              alt={`${alt} ${index + 1}`}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'cover',
                transition: 'transform 0.3s ease'
              }}
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/400x400?text=Image+Not+Found';
              }}
            />
          </Carousel.Slide>
        ))}
      </Carousel>

      {/* Custom Progress Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '8px',
        right: '12px',
        background: 'rgba(0,0,0,0.7)',
        color: 'white',
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: 500
      }}>
        {currentSlide + 1} / {images.length}
      </div>
    </div>
  );
};

export default ProductCarousel;