import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Jahedul Islam Hridoy — Official Website (jahedulislamhridoy.com)';
export const size = { width: 1200, height: 630 };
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
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #000422 0%, #071338 55%, #0B256B 100%)',
          color: '#FFFFFF',
          fontFamily: 'Georgia, serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(0, 85, 255, 0.22)',
              border: '1px solid rgba(96, 165, 250, 0.45)',
              borderRadius: '999px',
              padding: '10px 22px',
              fontSize: '20px',
              fontFamily: 'sans-serif',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#93C5FD',
            }}
          >
            OFFICIAL WEBSITE · JAHEDULISLAMHRIDOY.COM
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              borderRadius: '999px',
              padding: '10px 20px',
              fontSize: '18px',
              fontFamily: 'sans-serif',
              fontWeight: 700,
              color: '#6EE7B7',
            }}
          >
            DMCA PROTECTED · 26K+ CREATOR
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '76px',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
            }}
          >
            Jahedul Islam Hridoy
          </div>
          <div
            style={{
              fontSize: '30px',
              fontFamily: 'sans-serif',
              fontWeight: 600,
              color: '#CBD5E1',
              lineHeight: 1.35,
            }}
          >
            Digital Security, Fake Page Resolution, Web Platforms &amp; Independent Media
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.25)',
            paddingTop: '24px',
            fontFamily: 'sans-serif',
            fontSize: '20px',
            color: '#94A3B8',
          }}
        >
          <div style={{ display: 'flex', gap: '16px' }}>
            <span style={{ color: '#60A5FA', fontWeight: 700 }}>Account Security</span>
            <span>·</span>
            <span style={{ color: '#60A5FA', fontWeight: 700 }}>Work Proof</span>
            <span>·</span>
            <span style={{ color: '#60A5FA', fontWeight: 700 }}>Custom Tools</span>
            <span>·</span>
            <span style={{ color: '#60A5FA', fontWeight: 700 }}>News Portal</span>
          </div>
          <div style={{ color: '#FFFFFF', fontWeight: 700 }}>facebook.com/h4idoy</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
