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

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaScale = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 60 } });
  const ctaOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const lineWidth = interpolate(frame, [35, 75], [0, 450], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const urlOpacity = interpolate(frame, [70, 95], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const badgeOpacity = interpolate(frame, [100, 125], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const badgeScale = spring({ frame: frame - 100, fps, config: { damping: 12 } });

  const logoOpacity = interpolate(frame, [140, 165], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(frame, [260, 300], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const glowPulse = interpolate(Math.sin(frame * 0.05), [-1, 1], [25, 50]);

  // Breathing float on icon
  const floatY = interpolate(Math.sin(frame * 0.04), [-1, 1], [-5, 5]);

  // Dramatic slow zoom in
  const sceneDrift = interpolate(frame, [0, 300], [0.98, 1.02], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Pulsing glow ring behind CTA
  const ringScale = interpolate(Math.sin(frame * 0.03), [-1, 1], [0.95, 1.15]);
  const ringOpacity = interpolate(Math.sin(frame * 0.03), [-1, 1], [0.08, 0.2]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, opacity: fadeOut }}>
      <ParticleGrid density={14} color={COLORS.umbraBlue} speed={0.4} />

      {/* Radial glow */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.umbraBlue}10 0%, transparent 60%)`,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Pulsing ring behind CTA */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: `1.5px solid ${COLORS.umbraCyan}`,
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${ringScale})`,
          opacity: ringOpacity,
        }}
      />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          transform: `scale(${sceneDrift})`,
        }}
      >
        {/* Umbra icon */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `scale(${ctaScale}) translateY(${floatY}px)`,
            marginBottom: 10,
            filter: `drop-shadow(0 0 ${glowPulse}px ${COLORS.umbraCyan}25)`,
          }}
        >
          <Img src={staticFile('umbra-icon.svg')} width={80} height={80} />
        </div>

        {/* Main CTA */}
        <div
          style={{
            fontSize: 58,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightBold,
            color: COLORS.text,
            textAlign: 'center',
            opacity: ctaOpacity,
            transform: `scale(${ctaScale})`,
            lineHeight: 1.2,
            maxWidth: 850,
          }}
        >
          Incognito Mode
          <br />
          <span style={{ color: COLORS.umbraCyan }}>for Your Money</span>
        </div>

        {/* Line */}
        <div
          style={{
            width: lineWidth,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${COLORS.umbraBlue}, ${COLORS.umbraCyan}, ${COLORS.umbraBlue}, transparent)`,
            marginTop: 6,
            marginBottom: 6,
          }}
        />

        {/* URL */}
        <div
          style={{
            fontSize: 24,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightSemibold,
            color: COLORS.umbraCyan,
            opacity: urlOpacity,
            letterSpacing: '0.03em',
          }}
        >
          umbraprivacy.com
        </div>

        {/* Availability badge */}
        <div
          style={{
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            marginTop: 8,
          }}
        >
          <div
            style={{
              padding: '11px 28px',
              borderRadius: 24,
              border: `1px solid ${COLORS.green}40`,
              background: `${COLORS.green}0D`,
              color: COLORS.green,
              fontSize: 16,
              fontFamily: FONT.primary,
              fontWeight: FONT.weightMedium,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div style={{
              width: 8, height: 8, borderRadius: '50%', background: COLORS.green,
              boxShadow: `0 0 8px ${COLORS.green}80`,
            }} />
            Public Mainnet Live
          </div>
        </div>

        {/* Powered by Arcium */}
        <div
          style={{
            marginTop: 45,
            opacity: logoOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontFamily: FONT.primary,
              color: COLORS.textDim,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            Powered by
          </div>
          <div
            style={{
              fontSize: 28,
              fontFamily: FONT.primary,
              fontWeight: FONT.weightBold,
              color: COLORS.arciumPurple,
              letterSpacing: '0.08em',
              textShadow: `0 0 20px ${COLORS.arciumPurple}30`,
            }}
          >
            ARCIUM
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
