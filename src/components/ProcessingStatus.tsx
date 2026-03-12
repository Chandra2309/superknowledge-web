'use client';

import Image from 'next/image';
import ProgressBar from './ProgressBar';
import { StatusMessage, getProgress } from './StatusMessage';
import { VideoStatus } from '@/lib/types';
import { formatDuration } from '@/lib/utils';

interface ProcessingStatusProps {
  status: VideoStatus;
  onRetry?: () => void;
}

export default function ProcessingStatus({ status, onRetry }: ProcessingStatusProps) {
  const progress = getProgress(status.status);
  const isFailed = status.status === 'failed';
  const duration = status.duration_seconds || 0;
  const estimatedMins = Math.ceil((duration / 60) * 0.15); // ~3 min per 30min video

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-sm mx-auto">
      {/* Thumbnail */}
      {status.thumbnail_url && (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden">
          <Image
            src={status.thumbnail_url}
            alt={status.title || 'Video'}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      )}

      {/* Title */}
      {status.title && (
        <div className="text-center space-y-1">
          <h2 className="text-white font-semibold text-sm line-clamp-2">{status.title}</h2>
          {status.channel_name && (
            <p className="text-gray-400 text-xs">{status.channel_name}</p>
          )}
          {duration > 0 && (
            <p className="text-gray-500 text-xs">{formatDuration(duration)} lecture</p>
          )}
        </div>
      )}

      {/* Progress */}
      {!isFailed && (
        <div className="w-full space-y-3">
          <ProgressBar progress={progress} />
          <StatusMessage status={status.status} />
          {estimatedMins > 0 && (
            <p className="text-gray-500 text-xs text-center">
              Estimated: ~{estimatedMins} minute{estimatedMins !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      )}

      {/* Error */}
      {isFailed && (
        <div className="text-center space-y-3">
          <p className="text-red-400 text-sm">
            {status.error_message || 'Processing failed. Please try again.'}
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-6 py-2 bg-[#E94560] hover:bg-[#d63651] text-white rounded-lg text-sm font-medium transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      )}
    </div>
  );
}
