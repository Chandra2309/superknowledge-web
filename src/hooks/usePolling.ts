'use client';

import { useEffect, useRef, useCallback } from 'react';

interface UsePollingOptions {
  interval?: number;
  enabled?: boolean;
}

export function usePolling(
  callback: () => Promise<boolean>, // return true to stop polling
  options: UsePollingOptions = {}
) {
  const { interval = 5000, enabled = true } = options;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const run = async () => {
      const shouldStop = await callbackRef.current();
      if (shouldStop) stop();
    };

    run(); // run immediately on mount
    timerRef.current = setInterval(run, interval);

    return stop;
  }, [enabled, interval, stop]);

  return { stop };
}
