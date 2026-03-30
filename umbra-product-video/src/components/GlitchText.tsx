import React, { useMemo } from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS, FONT } from '../styles/theme';

const GLITCH_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`01';

export const GlitchText: React.FC<{
  text: string;
  startFrame?: number;
  revealDuration?: number;
  fontSize?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({
  text,
  startFrame = 0,
  revealDuration = 30,
  fontSize = 64,
  color = COLORS.text,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + revealDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const displayText = useMemo(() => {
    const revealedCount = Math.floor(progress * text.length);
    return text
      .split('')
      .map((char, i) => {
        if (i < revealedCount) return char;
        if (char === ' ') return ' ';
        if (progress === 0) return ' ';
        return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
      })
      .join('');
  }, [progress, text]);

  const opacity = interpolate(frame, [startFrame, startFrame + 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        fontSize,
        fontFamily: FONT.primary,
        fontWeight: FONT.weightBold,
        color,
        letterSpacing: '0.02em',
        opacity,
        textShadow: progress < 1
          ? `0 0 10px ${COLORS.umbraBlue}80, 0 0 20px ${COLORS.umbraCyan}40`
          : `0 0 20px ${COLORS.umbraBlue}60`,
        ...style,
      }}
    >
      {displayText}
    </div>
  );
};
