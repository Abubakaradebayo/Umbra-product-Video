import React from 'react';
import { Composition } from 'remotion';
import { UmbraVideo } from './UmbraVideo';
import { VIDEO } from './styles/theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UmbraVideo"
        component={UmbraVideo}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
