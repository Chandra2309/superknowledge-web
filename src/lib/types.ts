export interface Clip {
  id: string;
  sequence: number;
  title: string;
  start_time: string;
  end_time: string;
  duration_seconds: number;
  clip_url: string;
}

export interface VideoDetail {
  video_id: string;
  youtube_url: string;
  youtube_id: string;
  title: string;
  channel_name: string;
  thumbnail_url: string;
  duration_seconds: number;
  total_concepts: number;
  optimized_duration_seconds: number;
  status: string;
  created_at: string;
  clips: Clip[];
}

export interface VideoStatus {
  video_id: string;
  status: string;
  title?: string;
  channel_name?: string;
  thumbnail_url?: string;
  duration_seconds?: number;
  total_concepts?: number;
  optimized_duration_seconds?: number;
  error_message?: string;
}

export interface RecentVideo {
  video_id: string;
  title: string;
  channel_name: string;
  thumbnail_url: string;
  total_concepts: number;
  duration_seconds: number;
  optimized_duration_seconds: number;
  created_at: string;
}
