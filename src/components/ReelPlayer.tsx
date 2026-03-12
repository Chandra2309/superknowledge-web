'use client';

import { useRef, useCallback } from 'react';
import { Clip } from '@/lib/types';
import ClipInfo from './ClipInfo';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface ReelPlayerProps {
  clip: Clip;
  index: number;
  totalClips: number;
  onVisible?: (index: number) => void;
}

export default function ReelPlayer({ clip, index, totalClips, onVisible }: ReelPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const onEnter = useCallback(() => {
    videoRef.current?.play().catch(() => {});
    onVisible?.(index);
  }, [index, onVisible]);

  const onLeave = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  useIntersectionObserver(containerRef, onEnter, onLeave, 0.7);

  const handleClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      className="reel-item relative flex items-center justify-center bg-black cursor-pointer"
      style={{ height: '100dvh', scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
      onClick={handleClick}
    >
      <video
        ref={videoRef}
        src={clip.clip_url}
        className="w-full h-full object-contain"
        playsInline
        preload="metadata"
        loop={false}
      />
      <ClipInfo
        title={clip.title}
        currentIndex={index}
        totalClips={totalClips}
      />
    </div>
  );
}
