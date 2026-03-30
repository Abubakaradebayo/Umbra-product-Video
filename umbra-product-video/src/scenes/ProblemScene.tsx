import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import { COLORS, FONT } from '../styles/theme';
import { EncryptionEffect } from '../components/EncryptionEffect';

const MOCK_TXS = [
  { sig: '4xR8v...kN2m', from: 'GkT7x...9fPq', to: 'BvN3m...hL8w', amount: '2,340 SOL', usd: '$341,640' },
  { sig: '7mQ3s...pW5j', from: 'AeF6n...T9sK', to: 'D4mQw...N6jR', amount: '18,900 USDC', usd: '$18,900' },
  { sig: '2bL9k...cR4x', from: 'Hx7Kh...R3pB', to: '5vR1j...H4wM', amount: '890 SOL', usd: '$129,810' },
  { sig: '9nF5w...mT8q', from: 'Jk2Lp...sN7v', to: 'Qr6Wc...xB3g', amount: '45,200 USDC', usd: '$45,200' },
  { sig: '3kP7h...vJ2n', from: 'Ym4Rx...fK9s', to: 'Tw8Nb...jQ5d', amount: '5,670 SOL', usd: '$827,730' },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const encryptStart = 200;
  const encryptProgress = interpolate(frame, [encryptStart, encryptStart + 80], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const untilNowOpacity = interpolate(frame, [290, 320], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const untilNowScale = interpolate(frame, [290, 320], [0.85, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Subtle screen shake when encryption starts
  const shakeX = frame >= encryptStart && frame < encryptStart + 30
    ? Math.sin(frame * 1.5) * interpolate(frame, [encryptStart, encryptStart + 30], [3, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0;

  // "Until now" glow pulse
  const untilNowGlow = frame >= 290
    ? interpolate(Math.sin((frame - 290) * 0.1), [-1, 1], [30, 60])
    : 30;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 80,
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: 52,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightBold,
            color: COLORS.text,
            opacity: titleOpacity,
            marginBottom: 50,
            textAlign: 'center',
            lineHeight: 1.3,
          }}
        >
          On-chain, everything is{' '}
          <span style={{ color: COLORS.red }}>exposed</span>
        </div>

        {/* Explorer mockup */}
        <div
          style={{
            width: 1050,
            borderRadius: 16,
            border: `1px solid ${COLORS.textDim}30`,
            overflow: 'hidden',
            background: COLORS.bgCard,
            transform: `translateX(${shakeX}px)`,
          }}
        >
          {/* Explorer header */}
          <div
            style={{
              padding: '14px 24px',
              borderBottom: `1px solid ${COLORS.textDim}20`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, background: COLORS.solPurple }} />
              <span style={{ color: COLORS.textMuted, fontSize: 15, fontFamily: FONT.primary, fontWeight: FONT.weightMedium }}>
                Solana Explorer
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: COLORS.green }} />
              <span style={{ color: COLORS.textMuted, fontSize: 13, fontFamily: FONT.primary }}>Mainnet</span>
            </div>
          </div>

          {/* Column headers */}
          <div
            style={{
              padding: '10px 24px',
              display: 'flex',
              borderBottom: `1px solid ${COLORS.textDim}15`,
              gap: 16,
            }}
          >
            {['Signature', 'From', 'To', 'Amount', 'Value'].map((h) => (
              <div
                key={h}
                style={{
                  flex: 1,
                  color: COLORS.textDim,
                  fontSize: 12,
                  fontFamily: FONT.primary,
                  fontWeight: FONT.weightSemibold,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {h}
              </div>
            ))}
          </div>

          {/* Rows */}
          {MOCK_TXS.map((tx, i) => {
            const rowDelay = 30 + i * 18;
            const rowOpacity = interpolate(frame, [rowDelay, rowDelay + 15], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });

            const rowEncrypting = frame >= encryptStart + i * 12;
            const scanlineOpacity = rowEncrypting
              ? interpolate(frame, [encryptStart + i * 12, encryptStart + i * 12 + 20], [0, 0.08], {
                  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                })
              : 0;

            return (
              <div
                key={i}
                style={{
                  padding: '12px 24px',
                  display: 'flex',
                  gap: 16,
                  opacity: rowOpacity,
                  borderBottom: i < MOCK_TXS.length - 1 ? `1px solid ${COLORS.textDim}10` : 'none',
                  background: rowEncrypting
                    ? `${COLORS.umbraBlue}${Math.round(scanlineOpacity * 255).toString(16).padStart(2, '0')}`
                    : 'transparent',
                  transition: 'background 0.3s',
                }}
              >
                <div style={{ flex: 1, fontFamily: FONT.mono, fontSize: 14, color: COLORS.umbraCyan }}>
                  {rowEncrypting ? (
                    <EncryptionEffect originalText={tx.sig} startFrame={encryptStart + i * 12} encryptDuration={30} fontSize={14} />
                  ) : tx.sig}
                </div>
                <div style={{ flex: 1, fontFamily: FONT.mono, fontSize: 14, color: COLORS.text }}>
                  {rowEncrypting ? (
                    <EncryptionEffect originalText={tx.from} startFrame={encryptStart + i * 12 + 5} encryptDuration={30} fontSize={14} />
                  ) : tx.from}
                </div>
                <div style={{ flex: 1, fontFamily: FONT.mono, fontSize: 14, color: COLORS.text }}>
                  {rowEncrypting ? (
                    <EncryptionEffect originalText={tx.to} startFrame={encryptStart + i * 12 + 8} encryptDuration={30} fontSize={14} />
                  ) : tx.to}
                </div>
                <div style={{ flex: 1, fontFamily: FONT.mono, fontSize: 14, color: COLORS.text }}>
                  {rowEncrypting ? (
                    <EncryptionEffect originalText={tx.amount} startFrame={encryptStart + i * 12 + 3} encryptDuration={30} fontSize={14} />
                  ) : tx.amount}
                </div>
                <div style={{ flex: 1, fontFamily: FONT.mono, fontSize: 14, color: COLORS.green }}>
                  {rowEncrypting ? (
                    <EncryptionEffect originalText={tx.usd} startFrame={encryptStart + i * 12 + 6} encryptDuration={30} fontSize={14} />
                  ) : tx.usd}
                </div>
              </div>
            );
          })}
        </div>

        {/* "Until now." */}
        <div
          style={{
            marginTop: 55,
            fontSize: 60,
            fontFamily: FONT.primary,
            fontWeight: FONT.weightBold,
            color: COLORS.umbraCyan,
            opacity: untilNowOpacity,
            transform: `scale(${untilNowScale})`,
            textShadow: `0 0 ${untilNowGlow}px ${COLORS.umbraCyan}60, 0 0 ${untilNowGlow * 2}px ${COLORS.umbraBlue}20`,
          }}
        >
          Until now.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
