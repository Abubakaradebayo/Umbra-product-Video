import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
} from 'remotion';
import { COLORS, FONT } from '../styles/theme';
import { ParticleGrid } from '../components/ParticleGrid';

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 80 } });
  const logoOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const wordmarkOpacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wordmarkY = interpolate(frame, [45, 65], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const taglineOpacity = interpolate(frame, [90, 115], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lineWidth = interpolate(frame, [70, 110], [0, 500], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glowPulse = interpolate(Math.sin(frame * 0.06), [-1, 1], [20, 50]);

  // Breathing float on logo
  const floatY = interpolate(Math.sin(frame * 0.04), [-1, 1], [-6, 6]);

  // Slow zoom drift for cinematic feel
  const sceneDrift = interpolate(frame, [0, 450], [1, 1.03], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Arcium badge
  const badgeOpacity = interpolate(frame, [140, 165], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <ParticleGrid density={14} color={COLORS.umbraBlue} speed={0.25} />

      {/* Subtle radial glow */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.umbraBlue}15 0%, transparent 70%)`,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          transform: `scale(${sceneDrift})`,
        }}
      >
        {/* Umbra Icon */}
        <div
          style={{
            transform: `scale(${logoScale}) translateY(${floatY}px)`,
            opacity: logoOpacity,
            filter: `drop-shadow(0 0 ${glowPulse}px ${COLORS.umbraCyan}40)`,
          }}
        >
          <Img src={staticFile('umbra-icon.svg')} width={120} height={120} />
        </div>

        {/* UMBRA wordmark */}
        <div
          style={{
            opacity: wordmarkOpacity,
            transform: `translateY(${wordmarkY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontFamily: FONT.primary,
              fontWeight: FONT.weightBold,
              color: COLORS.text,
              letterSpacing: '0.12em',
              textShadow: `0 0 ${glowPulse}px ${COLORS.umbraBlue}50`,
            }}
          >
            UMBRA
          </div>
        </div>

        {/* Gradient line */}
        <div
          style={{
            width: lineWidth,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${COLORS.umbraBlue}, ${COLORS.umbraCyan}, ${COLORS.umbraBlue}, transparent)`,
          }}
        />

        {/* Tagline */}
        <div
          style={{
            opacity: taglineOpacity,
            fontSize: 32,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightMedium,
            color: COLORS.umbraCyan,
            letterSpacing: '0.2em',
          }}
        >
          INCOGNITO MODE FOR YOUR MONEY
        </div>

        {/* Powered by Arcium badge */}
        <div
          style={{
            opacity: badgeOpacity,
            marginTop: 20,
            padding: '10px 24px',
            borderRadius: 8,
            border: `1px solid ${COLORS.arciumPurple}40`,
            background: `${COLORS.arciumPurple}10`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: COLORS.arciumPurple,
              boxShadow: `0 0 8px ${COLORS.arciumPurple}`,
            }}
          />
          <span
            style={{
              fontSize: 16,
              fontFamily: FONT.primary,
              fontWeight: FONT.weightMedium,
              color: COLORS.arciumGray,
              letterSpacing: '0.1em',
            }}
          >
            POWERED BY ARCIUM
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
