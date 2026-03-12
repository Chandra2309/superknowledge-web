'use client';

import Link from 'next/link';

interface ReelHeaderProps {
  title: string;
  channelName: string;
}

export default function ReelHeader({ title, channelName }: ReelHeaderProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/80 to-transparent px-4 pt-4 pb-6 max-w-[480px] mx-auto">
      <div className="flex items-start gap-3">
        <Link
          href="/"
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors mt-0.5"
          aria-label="Back to home"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </Link>
        <div className="min-w-0">
          <h1 className="text-white text-sm font-semibold line-clamp-1">{title}</h1>
          <p className="text-gray-400 text-xs mt-0.5">{channelName}</p>
        </div>
      </div>
    </div>
  );
}
