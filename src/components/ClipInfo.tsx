'use client';

interface ClipInfoProps {
  title: string;
  currentIndex: number;
  totalClips: number;
}

export default function ClipInfo({ title, currentIndex, totalClips }: ClipInfoProps) {
  const dots = Array.from({ length: Math.min(totalClips, 12) });

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-4 pt-12 pb-6">
      <h2 className="text-white text-base font-semibold mb-3 line-clamp-2">{title}</h2>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {dots.map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all ${
                i === currentIndex % 12
                  ? 'w-4 h-1.5 bg-[#E94560]'
                  : 'w-1.5 h-1.5 bg-white/30'
              }`}
            />
          ))}
        </div>
        <span className="text-gray-400 text-xs ml-1">
          Clip {currentIndex + 1} of {totalClips}
        </span>
      </div>
    </div>
  );
}
