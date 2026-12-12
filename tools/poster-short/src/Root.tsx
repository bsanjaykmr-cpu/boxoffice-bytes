import React from 'react';
import {Composition, Still} from 'remotion';
import {Recap, Cover} from './Recap';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="BoxOfficeBytesPosterRecap" component={Recap} width={1080} height={1920} fps={30} durationInFrames={1590} />
    <Still id="Cover" component={Cover} width={1080} height={1920} />
  </>
);
