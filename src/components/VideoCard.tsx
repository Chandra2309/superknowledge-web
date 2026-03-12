import Link from 'next/link';
import Image from 'next/image';
import { RecentVideo } from '@/lib/types';
import { formatDuration } from '@/lib/utils';

interface VideoCardProps {
  video: RecentVideo;
}

export default function VideoCard({ video }: VideoCardProps) {
  const savedTime = video.duration_seconds - video.optimized_duration_seconds;
  const savedMins = Math.round(savedTime / 60);

  return (
    <Link href={`/reels/${video.video_id}`} className="block group">
      <div className="bg-[#1A1A2E] rounded-xl overflow-hidden hover:ring-1 hover:ring-[#E94560] transition-all">
        <div className="relative aspect-video">
          <Image
            src={video.thumbnail_url}
            alt={video.title}
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
            {formatDuration(video.optimized_duration_seconds)}
          </div>
        </div>
        <div className="p-3">
          <p className="text-white text-xs font-medium line-clamp-2 mb-1">{video.title}</p>
          <p className="text-gray-400 text-xs">{video.channel_name}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[#E94560] text-xs">{video.total_concepts} clips</span>
            {savedMins > 0 && (
              <span className="text-gray-500 text-xs">· saves ~{savedMins}m</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
