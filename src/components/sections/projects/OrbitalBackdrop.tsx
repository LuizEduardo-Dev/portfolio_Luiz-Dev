const ORBITAL_HALO =
  'radial-gradient(circle at center, color-mix(in srgb, var(--blue-700) 26%, transparent) 0%, color-mix(in srgb, var(--blue-900) 16%, transparent) 44%, transparent 72%)';

/** Fundo orbital giratório (referência Aether 1) controlado pela timeline do ProjectCarousel. */
export function OrbitalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="orbital-backdrop pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden will-change-transform"
    >
      <div
        className="h-[36rem] w-[36rem] rounded-full md:h-[54rem] md:w-[54rem]"
        style={{ background: ORBITAL_HALO }}
      />

      <svg
        viewBox="0 0 800 800"
        className="orbital-ring-cw absolute h-[42rem] w-[42rem] text-blue-500/25 md:h-[62rem] md:w-[62rem] will-change-transform"
        fill="none"
      >
        <circle cx="400" cy="400" r="360" stroke="currentColor" strokeWidth="1" strokeDasharray="6 14" />
        <path
          d="M 400 40 A 360 360 0 0 1 760 400"
          stroke="var(--blue-300)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M 400 760 A 360 360 0 0 1 40 400"
          stroke="var(--blue-500)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <circle cx="400" cy="40" r="3" fill="var(--blue-300)" fillOpacity="0.6" />
        <circle cx="400" cy="760" r="3" fill="var(--blue-300)" fillOpacity="0.6" />
      </svg>

      <svg
        viewBox="0 0 800 800"
        className="orbital-ring-ccw absolute h-[30rem] w-[30rem] text-blue-300/20 md:h-[46rem] md:w-[46rem] will-change-transform"
        fill="none"
      >
        <circle cx="400" cy="400" r="300" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
        <path
          d="M 188 188 A 300 300 0 0 1 612 188"
          stroke="var(--blue-300)"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />
        <line x1="400" y1="84" x2="400" y2="112" stroke="var(--blue-300)" strokeOpacity="0.45" />
        <line x1="400" y1="688" x2="400" y2="716" stroke="var(--blue-300)" strokeOpacity="0.45" />
        <line x1="84" y1="400" x2="112" y2="400" stroke="var(--blue-300)" strokeOpacity="0.45" />
        <line x1="688" y1="400" x2="716" y2="400" stroke="var(--blue-300)" strokeOpacity="0.45" />
      </svg>
    </div>
  );
}
