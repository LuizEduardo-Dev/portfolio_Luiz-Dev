import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Luiz Eduardo — Engenharia de Software Full Stack';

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
          background: 'linear-gradient(135deg, #05070b 0%, #0a0f18 55%, #0b1f3a 100%)',
          color: '#e6ebf2',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: '0.2em',
            color: '#6ea0e0',
          }}
        >
          <span>LUIZ.DEV</span>
          <span style={{ color: '#7d8aa0' }}>PORTFOLIO // 2026</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.05 }}>
            Engenharia de Software
          </div>
          <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.05, color: '#6ea0e0' }}>
            Multitenant
          </div>
          <div style={{ fontSize: 28, color: '#7d8aa0', marginTop: 8 }}>
            Sistemas escaláveis e interfaces web de alta performance.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, fontSize: 20, color: '#7d8aa0' }}>
          <span>Next.js</span>
          <span>•</span>
          <span>Java / Spring</span>
          <span>•</span>
          <span>TypeScript</span>
          <span>•</span>
          <span>WebGL</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
