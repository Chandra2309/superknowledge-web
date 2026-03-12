'use client';

import { useRef, useEffect, useState } from 'react';
import { Clip } from '@/lib/types';
import ReelPlayer from './ReelPlayer';

interface ReelFeedProps {
  clips: Clip[];
}

export default function ReelFeed({ clips }: ReelFeedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const container = containerRef.current;
      if (!container) return;
      if (e.key === 'ArrowDown' || e.key === 'j') {
        const next = Math.min(currentIndex + 1, clips.length - 1);
        container.children[next]?.scrollIntoView({ behavior: 'smooth' });
      }
      if (e.key === 'ArrowUp' || e.key === 'k') {
        const prev = Math.max(currentIndex - 1, 0);
        container.children[prev]?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, clips.length]);

  return (
    <div
      ref={containerRef}
      className="reel-feed w-full"
      style={{
        height: '100dvh',
        overflowY: 'scroll',
        scrollSnapType: 'y mandatory',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {clips.map((clip, i) => (
        <ReelPlayer
          key={clip.id}
          clip={clip}
          index={i}
          totalClips={clips.length}
          onVisible={setCurrentIndex}
        />
      ))}
    </div>
  );
}
