import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import './styles.css';
import {
  SceneAntigravity,
  SceneCodeEngine,
  SceneHook,
  SceneRoadmap,
  SceneStep1Scan,
} from './components/ScenesPart1';
import {
  SceneFinishAndCTA,
  SceneMasterStyleSheet,
  SceneNoTimelines,
  SceneStep3Build,
} from './components/ScenesPart2';
import { AudioSFXLayer, CaptionsOverlay } from './components/StagePrimitives';

export const TOTAL_DURATION_FRAMES = 2715;

export const ViralReelVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#05060A' }}>
      <Sequence from={0} durationInFrames={246}>
        <SceneHook />
      </Sequence>
      <Sequence from={246} durationInFrames={243}>
        <SceneAntigravity />
      </Sequence>
      <Sequence from={489} durationInFrames={387}>
        <SceneCodeEngine />
      </Sequence>
      <Sequence from={876} durationInFrames={87}>
        <SceneRoadmap />
      </Sequence>
      <Sequence from={963} durationInFrames={426}>
        <SceneStep1Scan />
      </Sequence>
      <Sequence from={1389} durationInFrames={210}>
        <SceneMasterStyleSheet />
      </Sequence>
      <Sequence from={1599} durationInFrames={363}>
        <SceneStep3Build />
      </Sequence>
      <Sequence from={1962} durationInFrames={195}>
        <SceneNoTimelines />
      </Sequence>
      <Sequence from={2157} durationInFrames={558}>
        <SceneFinishAndCTA />
      </Sequence>

      <CaptionsOverlay />
      <AudioSFXLayer />
    </AbsoluteFill>
  );
};
