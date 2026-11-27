import { ImageResponse } from 'next/og';
import { getProjectBySlug } from '@/lib/projects';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Case Study — Luiz Eduardo';

interface OgProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectOpenGraphImage({ params }: OgProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? 'Case Study';
  const summary = project?.summary.pt ?? 'Engenharia de Software Full Stack';
  const tech = project?.tech ?? [];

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
            fontSize: 20,
            letterSpacing: '0.18em',
            color: '#6ea0e0',
          }}
        >
          <span>LUIZ.DEV // CASE STUDY</span>
          <span style={{ color: '#7d8aa0' }}>{project?.year ?? '2026'}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 28, color: '#7d8aa0', maxWidth: 960, lineHeight: 1.35 }}>
            {summary}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {tech.map((item) => (
            <div
              key={item}
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                border: '1px solid #1a2536',
                background: '#101826',
                color: '#e6ebf2',
                fontSize: 20,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
