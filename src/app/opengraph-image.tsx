import { ImageResponse } from 'next/og';

export const alt = 'QUADROS — Woodworks & Custom Furniture Philippines';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0D0D0D',
          color: '#F7F7F5',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <svg
              width="72"
              height="72"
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
            <div
              style={{
                width: '1px',
                height: '52px',
                backgroundColor: 'rgba(247,247,245,0.22)',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '34px',
                  fontWeight: 700,
                  letterSpacing: '0.26em',
                }}
              >
                QUADROS
              </span>
              <span
                style={{
                  fontSize: '18px',
                  color: '#8A8A8A',
                  marginTop: '4px',
                  letterSpacing: '0.06em',
                }}
              >
                Woodworks &amp; Custom Furniture · Philippines
              </span>
            </div>
          </div>

          <span
            style={{
              fontSize: '14px',
              color: '#C98A55',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            MADE TO ORDER
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <span
            style={{
              fontSize: '64px',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Passion crafted, precision carved.
          </span>
          <span
            style={{
              fontSize: '24px',
              color: '#8A8A8A',
            }}
          >
            Solid-wood furniture, live-edge slabs, panel doors, upholstery &amp; modular cabinets.
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(247,247,245,0.16)',
            paddingTop: '24px',
          }}
        >
          <span style={{ fontSize: '18px', color: '#F7F7F5', letterSpacing: '0.12em' }}>
            DM FOR A FREE CONSULT &amp; QUOTE
          </span>
          <div
            style={{
              width: '140px',
              height: '4px',
              backgroundColor: '#A0612F',
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
