'use client';

const STATUS_MESSAGES: Record<string, string> = {
  processing: 'Starting up...',
  analyzing: 'AI is analyzing your lecture...',
  downloading: 'Downloading video...',
  cutting: 'Creating your reels...',
  uploading: 'Almost ready...',
  completed: 'Done!',
  failed: 'Something went wrong',
};

const STATUS_PROGRESS: Record<string, number> = {
  processing: 5,
  analyzing: 20,
  downloading: 50,
  cutting: 70,
  uploading: 90,
  completed: 100,
  failed: 0,
};

interface StatusMessageProps {
  status: string;
}

export function StatusMessage({ status }: StatusMessageProps) {
  return (
    <p className="text-gray-300 text-sm text-center">
      {STATUS_MESSAGES[status] || 'Processing...'}
    </p>
  );
}

export function getProgress(status: string): number {
  return STATUS_PROGRESS[status] ?? 10;
}
