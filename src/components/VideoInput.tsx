'use client';

import { useState } from 'react';
import { isValidYouTubeUrl } from '@/lib/utils';

interface VideoInputProps {
  onSubmit: (url: string) => void;
  isLoading?: boolean;
}

export default function VideoInput({ onSubmit, isLoading }: VideoInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Please paste a YouTube lecture URL');
      return;
    }
    if (!isValidYouTubeUrl(trimmed)) {
      setError('Please enter a valid YouTube URL');
      return;
    }
    onSubmit(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3">
      <div className="relative">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a YouTube lecture URL..."
          className="w-full px-4 py-4 bg-[#1A1A2E] text-white rounded-xl border border-gray-700 focus:border-[#E94560] focus:outline-none focus:ring-1 focus:ring-[#E94560] placeholder-gray-500 text-sm"
          disabled={isLoading}
        />
      </div>
      {error && (
        <p className="text-red-400 text-xs px-1">{error}</p>
      )}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 bg-[#E94560] hover:bg-[#d63651] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors text-sm"
      >
        {isLoading ? 'Starting...' : 'Convert to Reels'}
      </button>
    </form>
  );
}
