'use client';

import { useEffect, useState } from 'react';
import VideoCard from './VideoCard';
import { getRecentVideos } from '@/lib/api';
import { RecentVideo } from '@/lib/types';

export default function RecentVideos() {
  const [videos, setVideos] = useState<RecentVideo[]>([]);

  useEffect(() => {
    getRecentVideos(9)
      .then((data) => setVideos(data.videos || []))
      .catch(() => {});
  }, []);

  if (videos.length === 0) return null;

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-gray-800" />
        <span className="text-gray-500 text-xs uppercase tracking-widest">Recently Processed</span>
        <div className="h-px flex-1 bg-gray-800" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {videos.map((v) => (
          <VideoCard key={v.video_id} video={v} />
        ))}
      </div>
    </div>
  );
}
