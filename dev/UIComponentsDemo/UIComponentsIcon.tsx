import { useId } from 'react';

export function UIComponentsIcon({ size = 24 }: { size?: number }) {
  const surfaceId = useId();

  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={surfaceId} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#41d6b6" />
          <stop offset="1" stopColor="#007568" />
        </linearGradient>
      </defs>
      <path fill="#074e49" d="M2 19h36v7q0 1.8-2 2.9L23 36q-3 1.7-6 0L4 28.9Q2 27.8 2 26Z" />
      <path fill="#81e4c8" d="M2 16h36v5.5q0 1.8-2 2.9L23 31.5q-3 1.7-6 0L4 24.4Q2 23.3 2 21.5Z" />
      <path fill={`url(#${surfaceId})`} d="M17 4q3-1.7 6 0l13 7.1q2 1.1 2 2.9v4q0 1.8-2 2.9L23 28q-3 1.7-6 0L4 20.9Q2 19.8 2 18v-4q0-1.8 2-2.9Z" />
      <g transform="matrix(1 .55 -1 .55 20 4)" fill="#f3fffa">
        <rect x="2" y="2" width="6" height="6" rx="1.6" />
        <rect x="2" y="10" width="6" height="6" rx="1.6" />
        <rect x="10" y="10" width="6" height="6" rx="1.6" />
        <rect x="10" y="2" width="6" height="6" rx="1.6" fill="#b36112" />
        <rect x="8" y="0" width="6" height="6" rx="1.6" fill="#ffce57" />
      </g>
    </svg>
  );
}
