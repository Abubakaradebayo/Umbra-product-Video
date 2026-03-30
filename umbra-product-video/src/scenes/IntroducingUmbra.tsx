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

export const IntroducingUmbra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Icon entrance
  const iconScale = spring({ frame: frame - 20, fps, config: { damping: 10, stiffness: 60 } });
  const iconOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Title
  const titleOpacity = interpolate(frame, [55, 80], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const titleY = interpolate(frame, [55, 80], [25, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Subtitle
  const subOpacity = interpolate(frame, [90, 115], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Features
  const featuresOpacity = interpolate(frame, [140, 165], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Expanding glow rings
  const ring1Scale = interpolate(frame, [20, 150], [0.3, 3], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const ring1Opacity = interpolate(frame, [20, 150], [0.4, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const ring2Scale = interpolate(frame, [40, 170], [0.3, 3], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const ring2Opacity = interpolate(frame, [40, 170], [0.4, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const glowPulse = interpolate(Math.sin(frame * 0.05), [-1, 1], [30, 60]);

  // Breathing float on icon
  const floatY = interpolate(Math.sin(frame * 0.035), [-1, 1], [-8, 8]);
  const floatRotate = interpolate(Math.sin(frame * 0.02), [-1, 1], [-1.5, 1.5]);

  // Slow cinematic zoom
  const sceneDrift = interpolate(frame, [0, 600], [1, 1.025], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const features = [
    { label: 'Private Transfers', color: COLORS.umbraBlue },
    { label: 'Encrypted Swaps', color: COLORS.umbraCyan },
    { label: 'Compliance Ready', color: COLORS.green },
    { label: 'Public Mainnet Live', color: COLORS.arciumPurple },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <ParticleGrid density={12} color={COLORS.arciumPurple} speed={0.3} />

      {/* Radial glow behind icon */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.umbraBlue}18 0%, transparent 65%)`,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -55%)',
        }}
      />

      {/* Expanding rings */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -55%)' }}>
        <div
          style={{
            position: 'absolute',
            width: 160,
            height: 160,
            borderRadius: '50%',
            border: `1.5px solid ${COLORS.umbraBlue}`,
            transform: `translate(-50%, -50%) scale(${ring1Scale})`,
            opacity: ring1Opacity,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 160,
            height: 160,
            borderRadius: '50%',
            border: `1.5px solid ${COLORS.umbraCyan}`,
            transform: `translate(-50%, -50%) scale(${ring2Scale})`,
            opacity: ring2Opacity,
          }}
        />
      </div>

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${sceneDrift})`,
        }}
      >
        {/* Umbra Icon */}
        <div
          style={{
            transform: `scale(${iconScale}) translateY(${floatY}px) rotate(${floatRotate}deg)`,
            opacity: iconOpacity,
            marginBottom: 30,
            filter: `drop-shadow(0 0 ${glowPulse}px ${COLORS.umbraCyan}30)`,
          }}
        >
          <Img src={staticFile('umbra-icon.svg')} width={160} height={160} />
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 72,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightBold,
            color: COLORS.text,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            letterSpacing: '0.04em',
          }}
        >
          Solana's First Private Wallet
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 22,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightRegular,
            color: COLORS.textMuted,
            opacity: subOpacity,
            marginTop: 14,
            letterSpacing: '0.02em',
          }}
        >
          Built on Arcium's encrypted execution layer
        </div>

        {/* Feature pills */}
        <div
          style={{
            display: 'flex',
            gap: 14,
            marginTop: 50,
            opacity: featuresOpacity,
          }}
        >
          {features.map((feat, i) => {
            const pillScale = spring({
              frame: frame - (140 + i * 8),
              fps,
              config: { damping: 12 },
            });
            return (
              <div
                key={feat.label}
                style={{
                  padding: '11px 22px',
                  borderRadius: 24,
                  border: `1px solid ${feat.color}40`,
                  background: `${feat.color}0D`,
                  color: feat.color,
                  fontSize: 15,
                  fontFamily: FONT.primary,
                  fontWeight: FONT.weightMedium,
                  transform: `scale(${pillScale})`,
                  letterSpacing: '0.02em',
                }}
              >
                {feat.label}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
