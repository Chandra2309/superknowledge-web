const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function processVideo(youtubeUrl: string) {
  const res = await fetch(`${API_URL}/api/videos/process`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ youtube_url: youtubeUrl }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Failed to start processing');
  return data;
}

export async function getVideoStatus(videoId: string) {
  const res = await fetch(`${API_URL}/api/videos/${videoId}/status`);
  if (!res.ok) throw new Error('Failed to fetch status');
  return res.json();
}

export async function getVideo(videoId: string) {
  const res = await fetch(`${API_URL}/api/videos/${videoId}`);
  if (!res.ok) throw new Error('Failed to fetch video');
  return res.json();
}

export async function getRecentVideos(limit: number = 10) {
  const res = await fetch(`${API_URL}/api/videos/recent?limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch recent videos');
  return res.json();
}

