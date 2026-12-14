
import React from 'react';
import {Composition} from 'remotion';
import {EzznutriReel} from './EzznutriReel';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="EzznutriReel"
        component={EzznutriReel}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
