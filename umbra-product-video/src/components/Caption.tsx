import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS, FONT } from '../styles/theme';

export const Caption: React.FC<{
  text: string;
  startFrame?: number;
  duration?: number;
  position?: 'bottom' | 'top';
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  startFrame = 0,
  duration = 90,
  position = 'bottom',
  fontSize = 22,
  style,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [startFrame + duration - 15, startFrame + duration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const opacity = Math.min(fadeIn, fadeOut);

  const y = interpolate(frame, [startFrame, startFrame + 15], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame < startFrame || frame > startFrame + duration) return null;

  return (
    <div
      style={{
        position: 'absolute',
        [position]: 60,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${position === 'bottom' ? y : -y}px)`,
        zIndex: 100,
        ...style,
      }}
    >
      <div
        style={{
          padding: '14px 36px',
          borderRadius: 12,
          background: 'rgba(8, 8, 16, 0.85)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${COLORS.textDim}30`,
          maxWidth: 900,
        }}
      >
        <span
          style={{
            fontSize,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightMedium,
            color: COLORS.text,
            lineHeight: 1.5,
            textAlign: 'center',
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
