import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Container, Grid } from '@mantine/core';

interface VirtualizedGridProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  itemHeight: number;
  containerHeight: number;
  itemsPerRow?: number;
  gap?: number;
  overscan?: number;
  className?: string;
}

function VirtualizedGrid<T>({
  items,
  renderItem,
  itemHeight,
  containerHeight,
  itemsPerRow = 4,
  gap = 16,
  overscan = 5,
  className = '',
}: VirtualizedGridProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const scrollElementRef = useRef<HTMLDivElement>(null);

  // Calculate dimensions
  const rowHeight = itemHeight + gap;
  const totalRows = Math.ceil(items.length / itemsPerRow);
  const totalHeight = totalRows * rowHeight;

  // Calculate visible range
  const visibleRange = useMemo(() => {
    const startRow = Math.floor(scrollTop / rowHeight);
    const endRow = Math.min(
      totalRows - 1,
      Math.ceil((scrollTop + containerHeight) / rowHeight)
    );

    const startIndex = Math.max(0, startRow - overscan) * itemsPerRow;
    const endIndex = Math.min(
      items.length - 1,
      (endRow + overscan + 1) * itemsPerRow - 1
    );

    return { startIndex, endIndex, startRow: Math.max(0, startRow - overscan) };
  }, [scrollTop, containerHeight, rowHeight, totalRows, items.length, itemsPerRow, overscan]);

  // Handle scroll
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  // Get visible items
  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.startIndex, visibleRange.endIndex + 1);
  }, [items, visibleRange.startIndex, visibleRange.endIndex]);

  // Calculate offset for visible items
  const offsetY = visibleRange.startRow * rowHeight;

  return (
    <div
      ref={scrollElementRef}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div
          style={{
            transform: `translateY(${offsetY}px)`,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
          }}
        >
          <Grid gutter={gap}>
            {visibleItems.map((item, index) => {
              const actualIndex = visibleRange.startIndex + index;
              return (
                <Grid.Col
                  key={actualIndex}
                  span={12 / itemsPerRow}
                  style={{ minHeight: itemHeight }}
                >
                  {renderItem(item, actualIndex)}
                </Grid.Col>
              );
            })}
          </Grid>
        </div>
      </div>
    </div>
  );
}

export default VirtualizedGrid;