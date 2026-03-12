'use client';

import { useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import ProcessingStatus from '@/components/ProcessingStatus';
import { getVideoStatus } from '@/lib/api';
import { VideoStatus } from '@/lib/types';
import { usePolling } from '@/hooks/usePolling';

export default function ProcessingPage() {
  const router = useRouter();
  const params = useParams();
  const videoId = params.id as string;
  const [status, setStatus] = useState<VideoStatus | null>(null);

  const poll = useCallback(async (): Promise<boolean> => {
    try {
      const data: VideoStatus = await getVideoStatus(videoId);
      setStatus(data);
      if (data.status === 'completed') {
        router.push(`/reels/${videoId}`);
        return true;
      }
      if (data.status === 'failed') {
        return true; // stop polling
      }
    } catch {
      // keep polling on transient errors
    }
    return false;
  }, [videoId, router]);

  usePolling(poll, { interval: 5000 });

  const handleRetry = () => {
    router.push('/');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 max-w-[480px] mx-auto">
      {/* Back link */}
      <div className="absolute top-4 left-4">
        <Link href="/" className="text-gray-500 hover:text-white text-sm transition-colors">
          ← Back
        </Link>
      </div>

      {status ? (
        <ProcessingStatus status={status} onRetry={handleRetry} />
      ) : (
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-2 border-[#E94560] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-400 text-sm">Loading...</p>
        </div>
      )}
    </main>
  );
}
