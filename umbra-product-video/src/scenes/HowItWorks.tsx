import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { COLORS, FONT } from '../styles/theme';
import { ParticleGrid } from '../components/ParticleGrid';

const STEPS = [
  { label: 'Initiate', desc: 'User sends a\ntransaction', color: COLORS.text },
  { label: 'Encrypt', desc: 'Data split via\nMultiparty Computation', color: COLORS.umbraBlue },
  { label: 'Process', desc: 'Decentralized nodes\ncompute over encrypted data', color: COLORS.arciumPurple },
  { label: 'Deliver', desc: 'Result delivered\nprivately on-chain', color: COLORS.green },
];

const TECH = [
  { name: 'MPC', desc: 'Multiparty Computation' },
  { name: 'FHE', desc: 'Fully Homomorphic Encryption' },
  { name: 'ZKP', desc: 'Zero-Knowledge Proofs' },
];

export const HowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const subtitleOpacity = interpolate(frame, [15, 40], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const flowProgress = interpolate(frame, [60, 320], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const techOpacity = interpolate(frame, [340, 370], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const footerOpacity = interpolate(frame, [380, 410], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Traveling light pulse along the pipeline
  const lightPos = interpolate(frame, [80, 300], [0, 100], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Slow cinematic zoom
  const sceneDrift = interpolate(frame, [0, 750], [1, 1.02], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <ParticleGrid density={8} color={COLORS.arciumPurple} speed={0.2} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 80,
          transform: `scale(${sceneDrift})`,
        }}
      >
        {/* Header */}
        <div style={{ opacity: titleOpacity, marginBottom: 6 }}>
          <span style={{
            fontSize: 15, fontFamily: FONT.primary, fontWeight: FONT.weightSemibold,
            color: COLORS.arciumPurple, letterSpacing: '0.2em', textTransform: 'uppercase',
          }}>
            How It Works
          </span>
        </div>
        <div style={{
          fontSize: 46, fontFamily: FONT.primary, fontWeight: FONT.weightBold,
          color: COLORS.text, opacity: subtitleOpacity, marginBottom: 70, textAlign: 'center',
        }}>
          Your data stays private at every step
        </div>

        {/* Pipeline */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 0, maxWidth: 1200 }}>
          {STEPS.map((step, i) => {
            const stepStart = 60 + i * 65;
            const stepOpacity = interpolate(frame, [stepStart, stepStart + 35], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });
            const nodeScale = spring({ frame: frame - stepStart, fps, config: { damping: 12 } });
            const isActive = flowProgress >= i * 0.25;

            return (
              <React.Fragment key={i}>
                <div style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
                  opacity: stepOpacity, transform: `scale(${nodeScale})`, width: 170,
                }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: '50%',
                    border: `2px solid ${isActive ? step.color : COLORS.textDim}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: isActive ? `${step.color}10` : 'transparent',
                    boxShadow: isActive ? `0 0 25px ${step.color}20` : 'none',
                  }}>
                    <span style={{
                      fontSize: 26, fontFamily: FONT.primary, fontWeight: FONT.weightBold,
                      color: isActive ? step.color : COLORS.textDim,
                    }}>
                      {i + 1}
                    </span>
                  </div>
                  <div style={{
                    fontSize: 18, fontFamily: FONT.primary, fontWeight: FONT.weightSemibold,
                    color: isActive ? step.color : COLORS.textDim,
                  }}>
                    {step.label}
                  </div>
                  <div style={{
                    fontSize: 14, fontFamily: FONT.primary, color: COLORS.textMuted,
                    textAlign: 'center', lineHeight: 1.5, whiteSpace: 'pre-line',
                  }}>
                    {step.desc}
                  </div>
                </div>

                {i < STEPS.length - 1 && (
                  <div style={{ width: 100, marginTop: 35, position: 'relative', height: 2 }}>
                    <div style={{
                      position: 'absolute', width: '100%', height: '100%',
                      background: `${COLORS.textDim}25`,
                    }} />
                    <div style={{
                      position: 'absolute', height: '100%',
                      width: `${Math.min(1, Math.max(0, (flowProgress - i * 0.25) / 0.25)) * 100}%`,
                      background: `linear-gradient(90deg, ${STEPS[i].color}, ${STEPS[i + 1].color})`,
                      boxShadow: `0 0 8px ${COLORS.umbraBlue}40`,
                    }} />
                    {/* Traveling light pulse */}
                    {flowProgress > i * 0.25 && flowProgress < (i + 1) * 0.25 && (
                      <div style={{
                        position: 'absolute', height: 6, width: 20, top: -2, borderRadius: 3,
                        left: `${Math.min(1, Math.max(0, (flowProgress - i * 0.25) / 0.25)) * 100}%`,
                        background: STEPS[i + 1].color,
                        boxShadow: `0 0 12px ${STEPS[i + 1].color}, 0 0 24px ${STEPS[i + 1].color}60`,
                        transform: 'translateX(-50%)',
                      }} />
                    )}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Tech badges */}
        <div style={{ display: 'flex', gap: 24, marginTop: 60, opacity: techOpacity }}>
          {TECH.map((t, i) => {
            const s = spring({ frame: frame - (340 + i * 10), fps, config: { damping: 10 } });
            return (
              <div key={t.name} style={{
                transform: `scale(${s})`, display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 6, padding: '14px 30px', borderRadius: 12,
                border: `1px solid ${COLORS.arciumPurple}30`,
                background: `${COLORS.arciumPurple}08`,
              }}>
                <span style={{
                  fontSize: 20, fontFamily: FONT.mono, fontWeight: 700,
                  color: COLORS.arciumPurple, letterSpacing: '0.1em',
                }}>
                  {t.name}
                </span>
                <span style={{
                  fontSize: 11, fontFamily: FONT.primary, color: COLORS.textDim,
                }}>
                  {t.desc}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{
          fontSize: 18, fontFamily: FONT.primary, color: COLORS.textMuted,
          opacity: footerOpacity, marginTop: 35, textAlign: 'center',
        }}>
          Nobody sees your data. Not one node, not one party. The math won't allow it.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
