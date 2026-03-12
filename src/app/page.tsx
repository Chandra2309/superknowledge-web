'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import VideoInput from '@/components/VideoInput';
import RecentVideos from '@/components/RecentVideos';
import { processVideo } from '@/lib/api';

export default function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (url: string) => {
    setIsLoading(true);
    setError('');
    try {
      const data = await processVideo(url);
      router.push(`/processing/${data.video_id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-12 max-w-[480px] mx-auto">
      {/* Hero */}
      <div className="text-center mb-10 space-y-3">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#E94560] mb-2">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">SuperKnowledge</h1>
        <p className="text-gray-400 text-sm">Long Lectures. Short Reels. Real Knowledge.</p>
      </div>

      {/* Input */}
      <div className="w-full mb-4">
        <VideoInput onSubmit={handleSubmit} isLoading={isLoading} />
      </div>

      {error && (
        <p className="text-red-400 text-xs mb-6 text-center">{error}</p>
      )}

      <p className="text-gray-600 text-xs text-center mb-12">
        Paste any public YouTube lecture — AI removes the filler
      </p>

      {/* Recent Videos */}
      <RecentVideos />
    </main>
  );
}
