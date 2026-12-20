import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import captionsData from '../data/captions.json';

export const PALETTE = {
  stage: '#05060A',
  card: '#0D1117',
  cardAlt: '#131823',
  border: 'rgba(255,255,255,0.13)',
  pink: '#F42C5E',
  yellow: '#FDE047',
  green: '#22C55E',
  emerald: '#10B981',
  blue: '#3B82F6',
  cyan: '#22D3EE',
  indigo: '#6366F1',
  white: '#FFFFFF',
  slate: '#94A3B8',
};

export const FONT_SANS = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
export const FONT_SERIF = "'Playfair Display', Georgia, serif";
export const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

export const StageBackground: React.FC<{
  accent: string;
  secondaryAccent?: string;
  watermark?: string;
}> = ({ accent, secondaryAccent = '#3B82F6', watermark }) => {
  const frame = useCurrentFrame();
  const gridShift = (frame * 1.4) % 90;
  const orbPulse = 0.34 + 0.08 * Math.sin(frame * 0.045);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.stage, overflow: 'hidden' }}>
      {/* Top ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: -220,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 980,
          height: 980,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent} 0%, transparent 66%)`,
          opacity: orbPulse,
          filter: 'blur(90px)',
        }}
      />
      {/* Secondary side ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: 620,
          right: -280,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${secondaryAccent} 0%, transparent 68%)`,
          opacity: 0.22,
          filter: 'blur(110px)',
        }}
      />
      {/* Lower horizon glow */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 1100,
          height: 520,
          borderRadius: '50%',
          background: `radial-gradient(ellipse, ${accent} 0%, transparent 70%)`,
          opacity: 0.28,
          filter: 'blur(80px)',
        }}
      />

      {/* Giant subtle background step watermark */}
      {watermark && (
        <div
          style={{
            position: 'absolute',
            top: 380,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: FONT_SANS,
            fontSize: 560,
            fontWeight: 900,
            lineHeight: 0.9,
            color: 'transparent',
            WebkitTextStroke: `3px rgba(255,255,255,0.06)`,
            letterSpacing: '-0.04em',
            userSelect: 'none',
          }}
        >
          {watermark}
        </div>
      )}

      {/* 3D Perspective Floor Grid */}
      <div
        style={{
          position: 'absolute',
          left: '-35%',
          right: '-35%',
          bottom: -160,
          height: 820,
          perspective: '720px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: 'rotateX(68deg)',
            transformOrigin: 'center bottom',
            backgroundImage: `
              linear-gradient(to right, ${accent}40 1.5px, transparent 1.5px),
              linear-gradient(to bottom, ${accent}40 1.5px, transparent 1.5px)
            `,
            backgroundSize: '90px 90px',
            backgroundPosition: `0 ${gridShift}px`,
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle corner vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 48%, rgba(0,0,0,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export const MacWindow: React.FC<{
  title: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  accentBorder?: string;
}> = ({ title, children, style, accentBorder }) => (
  <div
    style={{
      background: 'linear-gradient(180deg, rgba(19,24,35,0.96) 0%, rgba(11,15,23,0.98) 100%)',
      borderRadius: 28,
      border: `1.5px solid ${accentBorder || PALETTE.border}`,
      boxShadow: `0 32px 90px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)`,
      overflow: 'hidden',
      ...style,
    }}
  >
    <div
      style={{
        height: 54,
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 22px',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', gap: 10 }}>
        <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#FF5F56' }} />
        <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#FFBD2E' }} />
        <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#27C93F' }} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: FONT_MONO,
          fontSize: 19,
          color: PALETTE.slate,
          letterSpacing: '0.02em',
          fontWeight: 600,
        }}
      >
        {title}
      </div>
    </div>
    <div style={{ padding: 34 }}>{children}</div>
  </div>
);

export const AccentHeadline: React.FC<{
  prefix: string;
  accentText: string;
  accentColor?: string;
  suffix?: string;
  size?: number;
}> = ({ prefix, accentText, accentColor = PALETTE.pink, suffix, size = 76 }) => (
  <div
    style={{
      fontFamily: FONT_SANS,
      fontSize: size,
      fontWeight: 900,
      lineHeight: 1.06,
      letterSpacing: '-0.03em',
      textAlign: 'center',
      color: PALETTE.white,
    }}
  >
    {prefix}{' '}
    <span
      style={{
        fontFamily: FONT_SERIF,
        fontStyle: 'italic',
        fontWeight: 700,
        color: accentColor,
        letterSpacing: '-0.01em',
      }}
    >
      {accentText}
    </span>
    {suffix ? ` ${suffix}` : ''}
  </div>
);

export const CursorPointer: React.FC<{
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  startFrame: number;
  arriveFrame: number;
  clickFrame?: number;
}> = ({ fromX, fromY, toX, toY, startFrame, arriveFrame, clickFrame }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;

  const t = interpolate(frame, [startFrame, arriveFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ease = 1 - Math.pow(1 - t, 3);
  const x = fromX + (toX - fromX) * ease;
  const y = fromY + (toY - fromY) * ease;

  const isClicking = clickFrame !== undefined && frame >= clickFrame && frame <= clickFrame + 6;
  const scale = isClicking ? 0.86 : 1;
  const rippleProgress =
    clickFrame !== undefined ? interpolate(frame, [clickFrame, clickFrame + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;

  return (
    <div style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none', zIndex: 50 }}>
      {clickFrame !== undefined && frame >= clickFrame && frame <= clickFrame + 18 && (
        <div
          style={{
            position: 'absolute',
            left: -34,
            top: -34,
            width: 68,
            height: 68,
            borderRadius: '50%',
            border: `4px solid ${PALETTE.pink}`,
            transform: `scale(${0.4 + rippleProgress * 1.4})`,
            opacity: 1 - rippleProgress,
          }}
        />
      )}
      <svg
        width="54"
        height="54"
        viewBox="0 0 28 28"
        style={{
          transform: `scale(${scale})`,
          filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.65))',
        }}
      >
        <path
          d="M5 3L23 13.5L14.8 15.8L11.2 24L5 3Z"
          fill="#FFFFFF"
          stroke="#05060A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

interface CaptionChunk {
  id: number;
  start: number;
  end: number;
  highlightIndex: number;
  highlightColor: string;
  words: { text: string; start: number; end: number }[];
}

export const CaptionsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const chunks = captionsData as CaptionChunk[];
  const active = chunks.find((c) => nowSec >= c.start - 0.04 && nowSec <= c.end + 0.14);
  if (!active) return null;

  const chunkStartFrame = Math.round(active.start * fps);
  const pop = spring({
    frame: Math.max(0, frame - chunkStartFrame),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 215,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 64px',
        zIndex: 80,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px 14px',
          transform: `translateY(${(1 - pop) * 18}px) scale(${0.92 + pop * 0.08})`,
          opacity: interpolate(pop, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        {active.words.map((w, idx) => {
          const isHL = idx === active.highlightIndex;
          return (
            <span
              key={`${active.id}-${idx}`}
              style={{
                fontFamily: FONT_SANS,
                fontSize: 54,
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                lineHeight: 1.05,
                padding: isHL ? '8px 18px' : '4px 6px',
                borderRadius: 12,
                backgroundColor: isHL ? active.highlightColor : 'rgba(5,6,10,0.48)',
                color: isHL ? '#05060A' : '#FFFFFF',
                boxShadow: isHL
                  ? `0 10px 28px ${active.highlightColor}45`
                  : '0 4px 18px rgba(0,0,0,0.85)',
                textShadow: isHL ? 'none' : '0 3px 12px rgba(0,0,0,0.9)',
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Frame-accurate SFX cue list synced to visual hits
const SFX_CUES: { sec: number; file: string; vol: number }[] = [
  { sec: 0.05, file: 'hit.wav', vol: 0.38 },
  { sec: 0.45, file: 'whoosh.wav', vol: 0.25 },
  { sec: 2.75, file: 'pop.wav', vol: 0.24 },
  { sec: 5.4, file: 'pop.wav', vol: 0.2 },
  { sec: 8.2, file: 'whoosh.wav', vol: 0.3 },
  { sec: 10.6, file: 'click.wav', vol: 0.36 },
  { sec: 13.7, file: 'chime.wav', vol: 0.22 },
  { sec: 16.3, file: 'whoosh.wav', vol: 0.28 },
  { sec: 19.2, file: 'pop.wav', vol: 0.22 },
  { sec: 21.0, file: 'pop.wav', vol: 0.22 },
  { sec: 23.4, file: 'pop.wav', vol: 0.24 },
  { sec: 25.1, file: 'pop.wav', vol: 0.24 },
  { sec: 29.2, file: 'whoosh.wav', vol: 0.3 },
  { sec: 32.1, file: 'whoosh.wav', vol: 0.28 },
  { sec: 34.0, file: 'pop.wav', vol: 0.22 },
  { sec: 36.8, file: 'scan.wav', vol: 0.3 },
  { sec: 40.5, file: 'pop.wav', vol: 0.2 },
  { sec: 44.2, file: 'chime.wav', vol: 0.26 },
  { sec: 46.3, file: 'hit.wav', vol: 0.34 },
  { sec: 46.45, file: 'whoosh.wav', vol: 0.28 },
  { sec: 50.8, file: 'chime.wav', vol: 0.3 },
  { sec: 53.3, file: 'whoosh.wav', vol: 0.28 },
  { sec: 54.4, file: 'tick.wav', vol: 0.22 },
  { sec: 54.9, file: 'tick.wav', vol: 0.22 },
  { sec: 55.4, file: 'tick.wav', vol: 0.22 },
  { sec: 57.5, file: 'click.wav', vol: 0.34 },
  { sec: 64.2, file: 'chime.wav', vol: 0.28 },
  { sec: 65.5, file: 'whoosh.wav', vol: 0.28 },
  { sec: 66.2, file: 'slash.wav', vol: 0.38 },
  { sec: 67.8, file: 'slash.wav', vol: 0.38 },
  { sec: 69.5, file: 'hit.wav', vol: 0.32 },
  { sec: 72.0, file: 'whoosh.wav', vol: 0.26 },
  { sec: 75.4, file: 'chime.wav', vol: 0.3 },
  { sec: 82.1, file: 'hit.wav', vol: 0.34 },
  { sec: 84.1, file: 'click.wav', vol: 0.38 },
  { sec: 85.4, file: 'pop.wav', vol: 0.22 },
  { sec: 86.7, file: 'pop.wav', vol: 0.22 },
];

export const AudioSFXLayer: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Audio src={staticFile('voiceover.mp3')} volume={1.0} />
      <Audio src={staticFile('sfx/bg_music.wav')} volume={0.14} />
      {SFX_CUES.map((cue, idx) => (
        <Sequence key={idx} from={Math.round(cue.sec * fps)} durationInFrames={Math.round(fps * 1.1)}>
          <Audio src={staticFile(`sfx/${cue.file}`)} volume={cue.vol} />
        </Sequence>
      ))}
    </>
  );
};
