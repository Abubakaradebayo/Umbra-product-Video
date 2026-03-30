import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  OffthreadVideo,
  staticFile,
} from 'remotion';
import { COLORS, FONT } from '../styles/theme';
import { ParticleGrid } from '../components/ParticleGrid';

// Captions synced to the screen recording flow
const FLOW_CAPTIONS = [
  { start: 0, end: 200, text: 'This is the Umbra dashboard. You can see your public balance, token holdings, and live price chart.' },
  { start: 220, end: 380, text: 'Tap the + button to see your options. You can Yield, Swap, Send, or Receive tokens.' },
  { start: 400, end: 560, text: 'Let\'s send some SOL. First, pick who you want to send it to. You can choose from saved addresses or recent contacts.' },
  { start: 580, end: 740, text: 'Now enter the amount. Use the slider to set what percentage of your balance to send.' },
  { start: 760, end: 900, text: 'Confirm the transaction. Umbra processes it through Arcium\'s encrypted execution layer.' },
  { start: 920, end: 1060, text: 'Done. Transaction successful. You can check it on the explorer or save the address.' },
  { start: 1080, end: 1200, text: 'Back on the dashboard, the balance has updated. The transaction went through privately.' },
  { start: 1220, end: 1350, text: 'Now let\'s look at Private Balance. This is where your shielded assets live. You can shield SOL to get started.' },
];

export const UserJourney: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Phone entry animation — slide up with tilt then settle
  const phoneScale = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 70 } });
  const phoneOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const phoneSlideY = interpolate(frame, [10, 50], [80, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const phoneRotate = interpolate(frame, [10, 50], [3, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Subtle continuous float
  const phoneFloat = interpolate(Math.sin(frame * 0.025), [-1, 1], [-4, 4]);

  const glowPulse = interpolate(Math.sin(frame * 0.07), [-1, 1], [12, 28]);

  // Find current caption
  const currentCaption = FLOW_CAPTIONS.find((c) => frame >= c.start && frame <= c.end);
  const captionOpacity = currentCaption
    ? Math.min(
        interpolate(frame, [currentCaption.start, currentCaption.start + 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        interpolate(frame, [currentCaption.end - 15, currentCaption.end], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <ParticleGrid density={6} color={COLORS.umbraBlue} speed={0.12} />

      {/* Section title */}
      <div style={{
        position: 'absolute', top: 30, width: '100%', textAlign: 'center',
        opacity: titleOpacity, zIndex: 10,
      }}>
        <span style={{
          fontSize: 14, fontFamily: FONT.primary, fontWeight: 600,
          color: COLORS.umbraBlue, letterSpacing: '0.2em',
        }}>
          REAL APP WALKTHROUGH
        </span>
      </div>

      {/* Phone with real video */}
      <AbsoluteFill style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          transform: `scale(${phoneScale}) translateY(${phoneSlideY + phoneFloat}px) rotate(${phoneRotate}deg)`,
          opacity: phoneOpacity,
          position: 'relative',
        }}>
          {/* Glow under phone */}
          <div style={{
            position: 'absolute', bottom: -25, left: '5%', width: '90%', height: 35,
            borderRadius: '50%',
            background: `radial-gradient(ellipse, ${COLORS.umbraCyan}25 0%, transparent 70%)`,
            filter: `blur(${glowPulse}px)`,
          }} />

          {/* iPhone 16 frame */}
          <div style={{
            width: 340, height: 720, borderRadius: 52, overflow: 'hidden',
            border: '5px solid #1c1c2e',
            background: '#000', position: 'relative',
            boxShadow: '0 25px 70px rgba(0,0,0,0.45), 0 0 0 1px #2a2a40',
          }}>
            {/* Dynamic island overlay */}
            <div style={{
              position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
              width: 100, height: 28, borderRadius: 14, background: '#000', zIndex: 20,
            }} />

            {/* Real screen recording video */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              overflow: 'hidden', borderRadius: 47,
            }}>
              <OffthreadVideo
                src={staticFile('app-recording.mov')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
                volume={0}
              />
            </div>

            {/* Home indicator */}
            <div style={{
              position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
              width: 110, height: 4, borderRadius: 2, background: '#fff', opacity: 0.15,
              zIndex: 20,
            }} />
          </div>
        </div>
      </AbsoluteFill>

      {/* Caption overlay */}
      {currentCaption && (
        <div style={{
          position: 'absolute', bottom: 50, left: 0, right: 0,
          display: 'flex', justifyContent: 'center',
          opacity: captionOpacity, zIndex: 100,
        }}>
          <div style={{
            padding: '14px 36px', borderRadius: 12,
            background: 'rgba(8, 8, 16, 0.88)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${COLORS.textDim}25`,
            maxWidth: 850,
          }}>
            <span style={{
              fontSize: 20, fontFamily: FONT.primary, fontWeight: 500,
              color: COLORS.text, lineHeight: 1.5, textAlign: 'center',
            }}>
              {currentCaption.text}
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
