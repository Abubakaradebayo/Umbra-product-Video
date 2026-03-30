import React from 'react';
import { COLORS } from '../styles/theme';

export const GlowBox: React.FC<{
  children: React.ReactNode;
  color?: string;
  padding?: number;
  borderRadius?: number;
  style?: React.CSSProperties;
}> = ({ children, color = COLORS.umbraBlue, padding = 40, borderRadius = 16, style }) => {
  return (
    <div
      style={{
        padding,
        borderRadius,
        border: `1px solid ${color}40`,
        background: `${COLORS.bgCardLight}CC`,
        boxShadow: `0 0 30px ${color}20, inset 0 0 30px ${color}10`,
        backdropFilter: 'blur(10px)',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
