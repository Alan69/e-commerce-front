import React, { useState } from 'react';
import { Carousel } from '@mantine/carousel';
import { Modal, ActionIcon, Box, Image, Grid, Group, Paper } from '@mantine/core';
import { IconZoomIn, IconChevronLeft, IconChevronRight, IconX } from '@tabler/icons-react';
import '@mantine/carousel/styles.css';

interface ProductImageCarouselProps {
  images: string[];
  title?: string;
  className?: string;
}

const ProductImageCarousel: React.FC<ProductImageCarouselProps> = ({ 
  images, 
  title = 'Product Image',
  className 
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomModalOpen, setZoomModalOpen] = useState(false);
  const [zoomImageIndex, setZoomImageIndex] = useState(0);

  const handleThumbnailClick = (index: number) => {
    setSelectedImage(index);
  };

  const handleZoomClick = (index: number) => {
    setZoomImageIndex(index);
    setZoomModalOpen(true);
  };

  const handleZoomModalClose = () => {
    setZoomModalOpen(false);
  };

  const handleZoomPrevious = () => {
    setZoomImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleZoomNext = () => {
    setZoomImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  if (!images || images.length === 0) {
    return (
      <Paper
        p="xl"
        radius="lg"
        style={{
          background: '#f8f9fa',
          border: '2px dashed #e9ecef',
          textAlign: 'center',
          aspectRatio: '1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px'
        }}
        className={className}
      >
        <Image
          src="https://via.placeholder.com/400x400?text=No+Image+Available"
          alt="No image available"
          style={{ maxWidth: '80%', opacity: 0.5 }}
        />
      </Paper>
    );
  }

  if (images.length === 1) {
    return (
      <div className={className}>
        <Paper
          radius="lg"
          style={{
            position: 'relative',
            background: '#f8f9fa',
            overflow: 'hidden',
            aspectRatio: '1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #e9ecef'
          }}
        >
          <Image
            src={images[0]}
            alt={title}
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'cover',
              cursor: 'zoom-in',
              transition: 'transform 0.3s ease'
            }}
            onClick={() => handleZoomClick(0)}
            className="hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/400x400?text=Image+Not+Found';
            }}
          />
          
          <ActionIcon
            variant="filled"
            color="dark"
            size="lg"
            radius="xl"
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(4px)'
            }}
            onClick={() => handleZoomClick(0)}
          >
            <IconZoomIn size={20} />
          </ActionIcon>
        </Paper>

        {/* Zoom Modal */}
        <Modal
          opened={zoomModalOpen}
          onClose={handleZoomModalClose}
          size="xl"
          centered
          withCloseButton={false}
          styles={{
            body: { padding: 0 },
            content: { background: 'transparent' }
          }}
        >
          <Box style={{ position: 'relative' }}>
            <ActionIcon
              variant="filled"
              color="dark"
              size="lg"
              radius="xl"
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                zIndex: 10,
                background: 'rgba(0,0,0,0.8)'
              }}
              onClick={handleZoomModalClose}
            >
              <IconX size={20} />
            </ActionIcon>
            
            <Image
              src={images[0]}
              alt={title}
              style={{
                width: '100%',
                maxHeight: '80vh',
                objectFit: 'contain'
              }}
            />
          </Box>
        </Modal>
      </div>
    );
  }

  return (
    <div className={className}>
      <Grid gutter="md">
        {/* Main Image */}
        <Grid.Col span={12}>
          <Paper
            radius="lg"
            style={{
              position: 'relative',
              background: '#f8f9fa',
              overflow: 'hidden',
              aspectRatio: '1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #e9ecef'
            }}
          >
            <Image
              src={images[selectedImage]}
              alt={`${title} ${selectedImage + 1}`}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'cover',
                cursor: 'zoom-in',
                transition: 'transform 0.3s ease'
              }}
              onClick={() => handleZoomClick(selectedImage)}
              className="hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/400x400?text=Image+Not+Found';
              }}
            />
            
            <ActionIcon
              variant="filled"
              color="dark"
              size="lg"
              radius="xl"
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(4px)'
              }}
              onClick={() => handleZoomClick(selectedImage)}
            >
              <IconZoomIn size={20} />
            </ActionIcon>

            {/* Image counter */}
            <div style={{
              position: 'absolute',
              bottom: '15px',
              right: '15px',
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              backdropFilter: 'blur(4px)'
            }}>
              {selectedImage + 1} / {images.length}
            </div>
          </Paper>
        </Grid.Col>

        {/* Thumbnail Navigation */}
        <Grid.Col span={12}>
          {images.length > 4 ? (
            // Use carousel for many images
            <Carousel
              slideSize="25%"
              slideGap="sm"
              align="start"
              slidesToScroll={1}
              controlSize={30}
              styles={{
                control: {
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  border: '1px solid #e9ecef',
                  color: '#1a1a1a',
                  '&:hover': {
                    backgroundColor: 'white'
                  }
                }
              }}
              nextControlIcon={<IconChevronRight size={16} />}
              previousControlIcon={<IconChevronLeft size={16} />}
            >
              {images.map((image, index) => (
                <Carousel.Slide key={index}>
                  <Paper
                    radius="md"
                    style={{
                      cursor: 'pointer',
                      border: selectedImage === index ? '2px solid #667eea' : '1px solid #e9ecef',
                      overflow: 'hidden',
                      aspectRatio: '1',
                      background: '#f8f9fa',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => handleThumbnailClick(index)}
                    className="hover:border-blue-400"
                  >
                    <Image
                      src={image}
                      alt={`${title} thumbnail ${index + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        opacity: selectedImage === index ? 1 : 0.7,
                        transition: 'opacity 0.3s ease'
                      }}
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/100x100?text=No+Image';
                      }}
                    />
                  </Paper>
                </Carousel.Slide>
              ))}
            </Carousel>
          ) : (
            // Simple grid for few images
            <Group gap="sm" justify="center">
              {images.map((image, index) => (
                <Paper
                  key={index}
                  radius="md"
                  style={{
                    cursor: 'pointer',
                    border: selectedImage === index ? '2px solid #667eea' : '1px solid #e9ecef',
                    overflow: 'hidden',
                    width: '80px',
                    height: '80px',
                    background: '#f8f9fa',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={() => handleThumbnailClick(index)}
                  className="hover:border-blue-400"
                >
                  <Image
                    src={image}
                    alt={`${title} thumbnail ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: selectedImage === index ? 1 : 0.7,
                      transition: 'opacity 0.3s ease'
                    }}
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/80x80?text=No+Image';
                    }}
                  />
                </Paper>
              ))}
            </Group>
          )}
        </Grid.Col>
      </Grid>

      {/* Zoom Modal */}
      <Modal
        opened={zoomModalOpen}
        onClose={handleZoomModalClose}
        size="xl"
        centered
        withCloseButton={false}
        styles={{
          body: { padding: 0 },
          content: { background: 'rgba(0,0,0,0.9)' }
        }}
      >
        <Box style={{ position: 'relative' }}>
          {/* Close Button */}
          <ActionIcon
            variant="filled"
            color="dark"
            size="lg"
            radius="xl"
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              zIndex: 10,
              background: 'rgba(255,255,255,0.9)'
            }}
            onClick={handleZoomModalClose}
          >
            <IconX size={20} style={{ color: '#1a1a1a' }} />
          </ActionIcon>

          {/* Navigation Controls */}
          {images.length > 1 && (
            <>
              <ActionIcon
                variant="filled"
                color="dark"
                size="xl"
                radius="xl"
                style={{
                  position: 'absolute',
                  left: '20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                  background: 'rgba(255,255,255,0.9)'
                }}
                onClick={handleZoomPrevious}
              >
                <IconChevronLeft size={24} style={{ color: '#1a1a1a' }} />
              </ActionIcon>

              <ActionIcon
                variant="filled"
                color="dark"
                size="xl"
                radius="xl"
                style={{
                  position: 'absolute',
                  right: '20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                  background: 'rgba(255,255,255,0.9)'
                }}
                onClick={handleZoomNext}
              >
                <IconChevronRight size={24} style={{ color: '#1a1a1a' }} />
              </ActionIcon>
            </>
          )}

          {/* Image Counter */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.9)',
            color: '#1a1a1a',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 600,
            zIndex: 10
          }}>
            {zoomImageIndex + 1} / {images.length}
          </div>

          <Image
            src={images[zoomImageIndex]}
            alt={`${title} zoomed ${zoomImageIndex + 1}`}
            style={{
              width: '100%',
              maxHeight: '80vh',
              objectFit: 'contain'
            }}
          />
        </Box>
      </Modal>
    </div>
  );
};

export default ProductImageCarousel;