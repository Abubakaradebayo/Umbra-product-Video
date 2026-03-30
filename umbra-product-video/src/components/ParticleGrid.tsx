import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { COLORS } from '../styles/theme';

export const ParticleGrid: React.FC<{
  density?: number;
  color?: string;
  speed?: number;
}> = ({ density = 20, color = COLORS.umbraBlue, speed = 0.5 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = useMemo(() => {
    const pts: Array<{ x: number; y: number; size: number; phase: number; driftSpeed: number }> = [];
    const spacingX = width / density;
    const spacingY = height / density;
    for (let i = 0; i < density; i++) {
      for (let j = 0; j < density; j++) {
        pts.push({
          x: spacingX * i + spacingX / 2,
          y: spacingY * j + spacingY / 2,
          size: 1.5 + Math.random() * 2,
          phase: Math.random() * Math.PI * 2,
          driftSpeed: 0.3 + Math.random() * 0.7,
        });
      }
    }
    return pts;
  }, [density, width, height]);

  return (
    <svg
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      {particles.map((p, i) => {
        const pulse = Math.sin(frame * 0.05 * speed + p.phase);
        const opacity = interpolate(pulse, [-1, 1], [0.1, 0.4]);
        const size = p.size * interpolate(pulse, [-1, 1], [0.8, 1.2]);
        // Subtle drift: each particle floats slowly
        const driftX = Math.sin(frame * 0.008 * p.driftSpeed + p.phase) * 8;
        const driftY = Math.cos(frame * 0.006 * p.driftSpeed + p.phase * 1.3) * 6;
        return (
          <circle
            key={i}
            cx={p.x + driftX}
            cy={p.y + driftY}
            r={size}
            fill={color}
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
};
