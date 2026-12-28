import { useCallback, useEffect, useRef, useState } from 'react';

interface CountdownState {
  secondsRemaining: number;
  isRunning: boolean;
  stop: () => void;
  restart: (seconds: number) => void;
}

/**
 * Ticking countdown that fires `onExpire` exactly once when it hits zero.
 * The callback lives in a ref so callers never need to memoize it.
 */
export function useCountdown(initialSeconds: number, onExpire: () => void): CountdownState {
  const [secondsRemaining, setSecondsRemaining] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);
  const expireRef = useRef(onExpire);
  expireRef.current = onExpire;

  const stop = useCallback(() => setIsRunning(false), []);
  const restart = useCallback((seconds: number) => {
    setSecondsRemaining(seconds);
    setIsRunning(true);
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setIsRunning(false);
          expireRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  return { secondsRemaining, isRunning, stop, restart };
}
