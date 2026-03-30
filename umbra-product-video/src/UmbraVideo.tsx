import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, interpolate, useCurrentFrame } from 'remotion';
import { IntroScene } from './scenes/IntroScene';
import { ProblemScene } from './scenes/ProblemScene';
import { IntroducingUmbra } from './scenes/IntroducingUmbra';
import { FeatureShowcase } from './scenes/FeatureShowcase';
import { HowItWorks } from './scenes/HowItWorks';
import { UserJourney } from './scenes/UserJourney';
import { OutroScene } from './scenes/OutroScene';
import { Caption } from './components/Caption';
import { SceneTransition } from './components/SceneTransition';
import { COLORS } from './styles/theme';

// Timeline (3 minutes = 5400 frames at 30fps)
// Scene 1: Intro               0-470     (0:00 - 0:15.7)  — overlaps by 20 frames
// Scene 2: The Problem         430-1070  (0:14.3 - 0:35.7)
// Scene 3: Introducing Umbra   1030-1670 (0:34.3 - 0:55.7)
// Scene 4: Feature Showcase    1630-2870 (0:54.3 - 1:35.7)
// Scene 5: How It Works        2830-3620 (1:34.3 - 2:00.7)
// Scene 6: User Journey        3580-4970 (1:59.3 - 2:45.7)
// Scene 7: Outro               4930-5400 (2:44.3 - 3:00)

const FADE = 20; // crossfade duration in frames

export const UmbraVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle volume swell: fade in over 3s, hold, fade out last 3s
  const musicVolume = Math.min(
    interpolate(frame, [0, 90], [0, 0.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(frame, [5310, 5400], [0.12, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* ===== AMBIENT BACKGROUND MUSIC ===== */}
      <Audio
        src={staticFile('ambient-bg.mp3')}
        volume={musicVolume}
        startFrom={0}
      />

      {/* ===== SCENE 1: Intro (15s + fade overlap) ===== */}
      <Sequence from={0} durationInFrames={470} name="Intro">
        <SceneTransition durationInFrames={470} fadeIn={0} fadeOut={FADE}>
          <IntroScene />
        </SceneTransition>
      </Sequence>
      <Sequence from={0} durationInFrames={470}>
        <Caption text="This is Umbra. Incognito mode for your money, built on Solana." startFrame={180} duration={200} />
      </Sequence>

      {/* ===== SCENE 2: The Problem (20s + fade overlap) ===== */}
      <Sequence from={430} durationInFrames={640} name="The Problem">
        <SceneTransition durationInFrames={640} fadeIn={FADE} fadeOut={FADE}>
          <ProblemScene />
        </SceneTransition>
      </Sequence>
      <Sequence from={450} durationInFrames={600}>
        <Caption text="Right now, every transaction on a public blockchain is out in the open. Sender, recipient, amount. All of it." startFrame={30} duration={180} />
        <Caption text="Anyone can look up your wallet and see exactly what you're doing with your money." startFrame={220} duration={150} />
        <Caption text="Until now." startFrame={420} duration={120} />
      </Sequence>

      {/* ===== SCENE 3: Introducing Umbra (20s + fade overlap) ===== */}
      <Sequence from={1030} durationInFrames={640} name="Introducing Umbra">
        <SceneTransition durationInFrames={640} fadeIn={FADE} fadeOut={FADE}>
          <IntroducingUmbra />
        </SceneTransition>
      </Sequence>
      <Sequence from={1050} durationInFrames={600}>
        <Caption text="Umbra is the first private wallet on Solana, built on top of Arcium's encrypted execution engine." startFrame={100} duration={200} />
        <Caption text="Private transfers. Encrypted swaps. Built-in compliance. All in one app." startFrame={340} duration={200} />
      </Sequence>

      {/* ===== SCENE 4: Feature Showcase (40s + fade overlap) ===== */}
      <Sequence from={1630} durationInFrames={1240} name="Feature Showcase">
        <SceneTransition durationInFrames={1240} fadeIn={FADE} fadeOut={FADE}>
          <FeatureShowcase />
        </SceneTransition>
      </Sequence>
      <Sequence from={1650} durationInFrames={1200}>
        <Caption text="When you send tokens through Umbra, the sender, recipient, and amount are all hidden. Nobody sees your business." startFrame={30} duration={300} />
        <Caption text="You can swap tokens too, and nobody can see the size of your trade or what you're trying to do." startFrame={430} duration={300} />
        <Caption text="And for institutions, there are viewing keys, risk filters, and geographic controls baked right in." startFrame={830} duration={300} />
      </Sequence>

      {/* ===== SCENE 5: How It Works (25s + fade overlap) ===== */}
      <Sequence from={2830} durationInFrames={790} name="How It Works">
        <SceneTransition durationInFrames={790} fadeIn={FADE} fadeOut={FADE}>
          <HowItWorks />
        </SceneTransition>
      </Sequence>
      <Sequence from={2850} durationInFrames={750}>
        <Caption text="So how does it actually work? Umbra runs on Arcium's trustless encrypted execution layer." startFrame={40} duration={200} />
        <Caption text="Your data gets encrypted and split across multiple nodes using multiparty computation." startFrame={260} duration={200} />
        <Caption text="No single node can see your data. Not one. The math makes it impossible." startFrame={500} duration={200} />
      </Sequence>

      {/* ===== SCENE 6: User Journey / App Demo (45s + fade overlap) ===== */}
      <Sequence from={3580} durationInFrames={1390} name="App Demo">
        <SceneTransition durationInFrames={1390} fadeIn={FADE} fadeOut={FADE}>
          <UserJourney />
        </SceneTransition>
      </Sequence>
      <Sequence from={3600} durationInFrames={1350}>
        <Caption text="Let me show you what using Umbra actually looks like." startFrame={10} duration={120} />
        <Caption text="Here's the main dashboard. You can see your public and private balances, your tokens, and live charts." startFrame={150} duration={250} />
        <Caption text="Sending is simple. Pick a token, type in how much, slide to adjust, and hit send. It's encrypted end to end." startFrame={450} duration={250} />
        <Caption text="Tap into any token to see its price, volume, and liquidity. You can swap or send right from here." startFrame={750} duration={250} />
        <Caption text="And here's the private balance view. These assets are fully shielded. Invisible on the public chain." startFrame={1050} duration={250} />
      </Sequence>

      {/* ===== SCENE 7: Outro (15s) ===== */}
      <Sequence from={4930} durationInFrames={470} name="Outro">
        <SceneTransition durationInFrames={470} fadeIn={FADE} fadeOut={0}>
          <OutroScene />
        </SceneTransition>
      </Sequence>
      <Sequence from={4950} durationInFrames={450}>
        <Caption text="Real privacy on Solana. Try Umbra today." startFrame={60} duration={250} />
      </Sequence>
    </AbsoluteFill>
  );
};
