'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ReelFeed from '@/components/ReelFeed';
import ReelHeader from '@/components/ReelHeader';
import { getVideo } from '@/lib/api';
import { VideoDetail } from '@/lib/types';

export default function ReelsPage() {
  const params = useParams();
  const videoId = params.id as string;
  const [video, setVideo] = useState<VideoDetail | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getVideo(videoId)
      .then(setVideo)
      .catch((err) => setError(err.message || 'Failed to load video'));
  }, [videoId]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-red-400 text-sm">{error}</p>
          <Link href="/" className="text-[#E94560] text-sm hover:underline">← Back to home</Link>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-[#E94560] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative max-w-[480px] mx-auto">
      <ReelHeader title={video.title} channelName={video.channel_name} />
      <ReelFeed clips={video.clips} />
    </div>
  );
}
