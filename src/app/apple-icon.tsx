import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0D0D0D',
        }}
      >
        <svg
          width="136"
          height="136"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 44.2 23.85 L 70.65 50.3 L 44.2 76.75 L 17.75 50.3 Z"
            stroke="#F7F7F5"
            strokeWidth="7.15"
            strokeLinejoin="miter"
          />
          <path
            d="M 35.0 57.1 L 44.5 47.6 L 67.1 70.2"
            stroke="#F7F7F5"
            strokeWidth="7.15"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
          <path
            d="M 45.2 18.4 L 55.6 18.4 L 87.0 49.8 L 76.6 49.8 Z"
            fill="#8A8A8A"
          />
          <path
            d="M 76.6 50.8 L 87.0 50.8 L 70.7 66.7 L 65.5 61.5 Z"
            fill="#4D4B4B"
          />
          <path
            d="M 58.4 68.6 L 63.6 73.8 L 55.6 81.8 L 45.2 81.8 Z"
            fill="#4D4B4B"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
