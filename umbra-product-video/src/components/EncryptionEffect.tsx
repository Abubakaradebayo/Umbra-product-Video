import React, { useMemo } from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS, FONT } from '../styles/theme';

const HEX_CHARS = '0123456789ABCDEF';

export const EncryptionEffect: React.FC<{
  originalText: string;
  startFrame?: number;
  encryptDuration?: number;
  fontSize?: number;
  showOriginalFirst?: boolean;
}> = ({
  originalText,
  startFrame = 0,
  encryptDuration = 30,
  fontSize = 24,
  showOriginalFirst = true,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [startFrame, startFrame + encryptDuration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const displayText = useMemo(() => {
    if (showOriginalFirst) {
      const encryptedCount = Math.floor(progress * originalText.length);
      return originalText
        .split('')
        .map((char, i) => {
          if (i < encryptedCount) {
            return HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
          }
          return char;
        })
        .join('');
    } else {
      const revealedCount = Math.floor(progress * originalText.length);
      return originalText
        .split('')
        .map((char, i) => {
          if (i < revealedCount) return char;
          if (progress === 0) return HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
          return HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
        })
        .join('');
    }
  }, [progress, originalText, showOriginalFirst]);

  const color = showOriginalFirst
    ? interpolate(progress, [0, 1], [0, 1]) > 0.5
      ? COLORS.umbraBlue
      : COLORS.text
    : interpolate(progress, [0, 1], [0, 1]) > 0.5
      ? COLORS.text
      : COLORS.umbraBlue;

  return (
    <span
      style={{
        fontSize,
        fontFamily: 'monospace',
        color,
        letterSpacing: '0.05em',
      }}
    >
      {displayText}
    </span>
  );
};
