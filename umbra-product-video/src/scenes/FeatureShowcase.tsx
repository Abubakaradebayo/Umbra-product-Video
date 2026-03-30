import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';
import { COLORS, FONT } from '../styles/theme';
import { FadeIn } from '../components/FadeIn';
import { ParticleGrid } from '../components/ParticleGrid';

const FeatureSection: React.FC<{
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
}> = ({ title, subtitle, description, icon, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 80 } });
  const contentOpacity = interpolate(frame, [25, 50], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const lineWidth = interpolate(frame, [20, 70], [0, 100], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Icon breathing/float
  const iconFloat = interpolate(Math.sin(frame * 0.04), [-1, 1], [-5, 5]);
  const iconGlow = interpolate(Math.sin(frame * 0.06), [-1, 1], [15, 40]);

  // Text slide-in from right
  const textSlideX = interpolate(frame, [25, 55], [30, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 80,
        flexDirection: 'row',
        padding: '0 140px',
      }}
    >
      {/* Icon side */}
      <div
        style={{
          transform: `scale(${scale}) translateY(${iconFloat}px)`,
          width: 200,
          height: 200,
          borderRadius: 28,
          border: `1.5px solid ${accentColor}35`,
          background: `${accentColor}08`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 0 ${iconGlow}px ${accentColor}20, 0 0 ${iconGlow * 2}px ${accentColor}08`,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Text side */}
      <div style={{ opacity: contentOpacity, maxWidth: 700, transform: `translateX(${textSlideX}px)` }}>
        <div
          style={{
            fontSize: 14,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightSemibold,
            color: accentColor,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            fontSize: 48,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightBold,
            color: COLORS.text,
            marginBottom: 10,
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>

        <div
          style={{
            width: `${lineWidth}%`,
            height: 2,
            background: `linear-gradient(90deg, ${accentColor}, transparent)`,
            marginBottom: 20,
          }}
        />

        <div
          style={{
            fontSize: 20,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightRegular,
            color: COLORS.textMuted,
            lineHeight: 1.7,
          }}
        >
          {description}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Icons
const TransferIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <path d="M15 28H58M58 28L46 16M58 28L46 40" stroke={COLORS.umbraBlue} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M65 52H22M22 52L34 40M22 52L34 64" stroke={COLORS.umbraCyan} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SwapIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <circle cx="30" cy="40" r="18" stroke={COLORS.umbraBlue} strokeWidth="2.5" />
    <circle cx="50" cy="40" r="18" stroke={COLORS.umbraCyan} strokeWidth="2.5" />
    <path d="M36 32L44 40L36 48" stroke={COLORS.text} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
  </svg>
);

const ComplianceIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <path d="M40 12L62 24V42C62 56 52 66 40 70C28 66 18 56 18 42V24L40 12Z" stroke={COLORS.green} strokeWidth="2.5" fill={`${COLORS.green}08`} />
    <path d="M30 40L37 47L52 32" stroke={COLORS.green} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FeatureShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <ParticleGrid density={8} color={COLORS.umbraBlue} speed={0.15} />

      <Sequence from={0} durationInFrames={400}>
        <FeatureSection
          subtitle="Core Feature"
          title="Private Transfers"
          description="When you send through Umbra, nobody sees who sent it, who got it, or how much. Your money moves in silence."
          icon={<TransferIcon />}
          accentColor={COLORS.umbraBlue}
        />
      </Sequence>

      <Sequence from={400} durationInFrames={400}>
        <FeatureSection
          subtitle="Confidential Trading"
          title="Encrypted Swaps"
          description="Trade tokens without showing your hand. Nobody can see the size of your swap or figure out your strategy."
          icon={<SwapIcon />}
          accentColor={COLORS.umbraCyan}
        />
      </Sequence>

      <Sequence from={800} durationInFrames={400}>
        <FeatureSection
          subtitle="Enterprise Ready"
          title="Built-in Compliance"
          description="Need to prove a transaction to a regulator? Viewing keys let you do that. Plus risk filters and geo controls built in."
          icon={<ComplianceIcon />}
          accentColor={COLORS.green}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
