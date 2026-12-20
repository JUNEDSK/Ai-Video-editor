import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AccentHeadline,
  CursorPointer,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  MacWindow,
  PALETTE,
  StageBackground,
} from './StagePrimitives';

// Scene 1: HOOK (0.00s - 8.20s -> 246 frames)
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pushZoom = interpolate(frame, [0, 246], [1.0, 1.07]);
  const badgePop = spring({ frame, fps, config: { damping: 13, stiffness: 190 } });
  const costPop = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 12, stiffness: 180 } });
  const pill1 = spring({ frame: Math.max(0, frame - 82), fps, config: { damping: 14, stiffness: 190 } });
  const pill2 = spring({ frame: Math.max(0, frame - 155), fps, config: { damping: 14, stiffness: 190 } });
  const pill3 = spring({ frame: Math.max(0, frame - 180), fps, config: { damping: 14, stiffness: 190 } });

  return (
    <AbsoluteFill>
      <StageBackground accent={PALETTE.pink} secondaryAccent={PALETTE.indigo} />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 210,
          paddingLeft: 70,
          paddingRight: 70,
          transform: `scale(${pushZoom})`,
        }}
      >
        {/* Top Year Pill */}
        <div
          style={{
            transform: `scale(${badgePop})`,
            padding: '10px 26px',
            borderRadius: 999,
            background: 'rgba(244,44,94,0.16)',
            border: `1.5px solid ${PALETTE.pink}`,
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: '#FDA4AF',
            letterSpacing: '0.12em',
            marginBottom: 42,
          }}
        >
          2026 AI WORKFLOW
        </div>

        {/* Hero Mixed Headline */}
        <div style={{ transform: `translateY(${(1 - badgePop) * 30}px)`, opacity: badgePop, marginBottom: 60 }}>
          <AccentHeadline prefix="Stop editing" accentText="manually" accentColor={PALETTE.pink} size={86} />
        </div>

        {/* Big Crimson $0 / Zero Footage Hero Metric Card */}
        <div
          style={{
            transform: `scale(${0.7 + costPop * 0.3}) rotate(-1.5deg)`,
            opacity: costPop,
            background: `linear-gradient(135deg, ${PALETTE.pink} 0%, #C81E4C 100%)`,
            borderRadius: 38,
            padding: '44px 72px',
            boxShadow: `0 28px 100px ${PALETTE.pink}66, inset 0 2px 0 rgba(255,255,255,0.35)`,
            textAlign: 'center',
            marginBottom: 56,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>
            RAW FOOTAGE NEEDED
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 162, fontWeight: 900, lineHeight: 0.96, letterSpacing: '-0.05em', color: '#FFFFFF' }}>
            $0
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: PALETTE.yellow, marginTop: 6 }}>
            100% CODE-DRIVEN
          </div>
        </div>

        {/* Struck-through "No Camera / No Raw Clips" Pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: 680 }}>
          {[
            { label: 'No Camera Required', pop: pill2, icon: '🎥' },
            { label: 'No Raw Footage', pop: pill1, icon: '📁' },
            { label: 'Built To Go Viral', pop: pill3, icon: '🚀', highlight: true },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                transform: `translateY(${(1 - item.pop) * 28}px) scale(${0.92 + item.pop * 0.08})`,
                opacity: item.pop,
                background: item.highlight ? 'rgba(34,197,94,0.16)' : 'rgba(13,17,23,0.92)',
                border: `1.5px solid ${item.highlight ? PALETTE.green : PALETTE.border}`,
                borderRadius: 20,
                padding: '20px 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: FONT_SANS,
                fontSize: 30,
                fontWeight: 800,
                color: item.highlight ? '#86EFAC' : '#E2E8F0',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span>{item.icon}</span>
                <span style={{ textDecoration: item.highlight ? 'none' : 'line-through', opacity: item.highlight ? 1 : 0.72 }}>
                  {item.label}
                </span>
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: item.highlight ? PALETTE.green : PALETTE.pink }}>
                {item.highlight ? '✓ LIVE' : '✕ SKIP'}
              </span>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 2: Antigravity 2.0 + Gemini 3.5 Flash (8.20s - 16.30s -> 243 frames)
export const SceneAntigravity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pushZoom = interpolate(frame, [0, 243], [1.0, 1.06]);
  const winPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 170 } });
  const geminiPop = spring({ frame: Math.max(0, frame - 140), fps, config: { damping: 13, stiffness: 190 } });
  const btnScale = frame >= 70 && frame <= 78 ? 0.93 : 1;
  const glowSweep = interpolate(frame, [0, 243], [-200, 1000]);

  return (
    <AbsoluteFill>
      <StageBackground accent={PALETTE.blue} secondaryAccent={PALETTE.cyan} />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 220,
          paddingLeft: 64,
          paddingRight: 64,
          transform: `scale(${pushZoom})`,
        }}
      >
        <div style={{ marginBottom: 48, transform: `translateY(${(1 - winPop) * 26}px)`, opacity: winPop }}>
          <AccentHeadline prefix="Google" accentText="Antigravity 2.0" accentColor={PALETTE.cyan} size={74} />
        </div>

        <MacWindow
          title="Antigravity 2.0 · Workspace"
          style={{
            width: 900,
            transform: `perspective(1200px) rotateX(${interpolate(frame, [0, 80], [6, 1.5], { extrapolateRight: 'clamp' })}deg) scale(${0.88 + winPop * 0.12})`,
            opacity: winPop,
            position: 'relative',
          }}
          accentBorder="rgba(59,130,246,0.4)"
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, padding: '26px 0' }}>
            {/* Glowing A App Icon */}
            <div
              style={{
                width: 148,
                height: 148,
                borderRadius: 34,
                background: 'linear-gradient(145deg, #1E293B 0%, #090D16 100%)',
                border: '2px solid rgba(59,130,246,0.55)',
                boxShadow: '0 22px 60px rgba(59,130,246,0.42)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_SANS,
                fontSize: 82,
                fontWeight: 900,
                backgroundImage: 'linear-gradient(135deg, #22D3EE, #3B82F6, #A855F7)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                position: 'relative',
              }}
            >
              A
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 900, color: '#FFFFFF' }}>
                Full Agentic Workspace
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: PALETTE.slate, marginTop: 10 }}>
                code · assets · render · preview
              </div>
            </div>

            {/* Interactive Open Button clicked by cursor */}
            <div
              style={{
                transform: `scale(${btnScale})`,
                padding: '18px 66px',
                borderRadius: 999,
                background: `linear-gradient(90deg, ${PALETTE.pink} 0%, #D91E53 100%)`,
                fontFamily: FONT_SANS,
                fontSize: 30,
                fontWeight: 800,
                color: '#FFFFFF',
                boxShadow: `0 14px 40px ${PALETTE.pink}55`,
              }}
            >
              Open Workspace
            </div>

            {/* Status Metrics */}
            <div style={{ display: 'flex', gap: 18, width: '100%', marginTop: 16 }}>
              {[
                { label: 'PLAN', val: 'Full Agentic', col: PALETTE.green },
                { label: 'ENGINE', val: 'Code-Driven', col: PALETTE.cyan },
                { label: 'OUTPUT', val: '9:16 1080p', col: PALETTE.yellow },
              ].map((m, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.035)',
                    border: '1px solid rgba(255,255,255,0.09)',
                    borderRadius: 18,
                    padding: '18px 14px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: PALETTE.slate, letterSpacing: '0.1em' }}>
                    {m.label}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: m.col, marginTop: 6 }}>
                    {m.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Animated light sheen */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: glowSweep,
              width: 140,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
              transform: 'skewX(-18deg)',
              pointerEvents: 'none',
            }}
          />
        </MacWindow>

        {/* Powered by Gemini 3.5 Flash badge */}
        <div
          style={{
            marginTop: 48,
            transform: `translateY(${(1 - geminiPop) * 28}px) scale(${0.86 + geminiPop * 0.14})`,
            opacity: geminiPop,
            padding: '20px 40px',
            borderRadius: 999,
            background: 'rgba(15,23,42,0.94)',
            border: '2px solid rgba(34,211,238,0.55)',
            boxShadow: '0 16px 50px rgba(34,211,238,0.28)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 800,
            color: '#FFFFFF',
          }}
        >
          <span style={{ color: PALETTE.cyan, fontSize: 34 }}>✦</span>
          <span>Powered by</span>
          <span style={{ color: PALETTE.yellow }}>Gemini 3.5 Flash</span>
        </div>

        <CursorPointer
          fromX={840}
          fromY={1080}
          toX={555}
          toY={768}
          startFrame={26}
          arriveFrame={66}
          clickFrame={71}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 3: Open-Source Tools 2x2 Grid -> Code to Vertical Reel (16.30s - 29.20s -> 387 frames)
export const SceneCodeEngine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pushZoom = interpolate(frame, [0, 387], [1.0, 1.05]);
  const headPop = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });

  const tools = [
    { num: '01', name: 'HyperFrames', sub: 'HTML Motion', col: PALETTE.cyan, at: 150 },
    { num: '02', name: 'Remotion', sub: 'React Video', col: PALETTE.blue, at: 205 },
    { num: '03', name: 'FFmpeg', sub: 'Encode + Mix', col: PALETTE.green, at: 245 },
    { num: '04', name: 'Edge TTS', sub: 'Free Voices', col: PALETTE.yellow, at: 270 },
  ];

  const reelPop = spring({ frame: Math.max(0, frame - 265), fps, config: { damping: 13, stiffness: 170 } });

  return (
    <AbsoluteFill>
      <StageBackground accent={PALETTE.cyan} secondaryAccent={PALETTE.green} />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 190,
          paddingLeft: 64,
          paddingRight: 64,
          transform: `scale(${pushZoom})`,
        }}
      >
        <div style={{ opacity: headPop, transform: `translateY(${(1 - headPop) * 24}px)`, marginBottom: 40 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 21, color: PALETTE.cyan, textAlign: 'center', letterSpacing: '0.16em', marginBottom: 14, fontWeight: 700 }}>
            YOUR FREE VIDEO ENGINE
          </div>
          <AccentHeadline prefix="Not just" accentText="websites" accentColor={PALETTE.cyan} suffix="anymore" size={68} />
        </div>

        {/* 2x2 Tool Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, width: 900, marginBottom: 40 }}>
          {tools.map((t) => {
            const active = frame >= t.at;
            const pop = active
              ? spring({ frame: frame - t.at, fps, config: { damping: 13, stiffness: 200 } })
              : 0;
            return (
              <div
                key={t.num}
                style={{
                  background: active ? `linear-gradient(155deg, ${t.col}22 0%, rgba(13,17,23,0.96) 100%)` : 'rgba(13,17,23,0.72)',
                  border: `2px solid ${active ? t.col : 'rgba(255,255,255,0.09)'}`,
                  borderRadius: 24,
                  padding: '28px 28px',
                  boxShadow: active ? `0 18px 50px ${t.col}28` : 'none',
                  transform: `scale(${active ? 0.94 + pop * 0.06 : 0.96})`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: active ? t.col : PALETTE.slate, fontWeight: 700 }}>
                    {t.num}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: active ? `${t.col}25` : 'rgba(255,255,255,0.06)',
                      color: active ? t.col : PALETTE.slate,
                    }}
                  >
                    {active ? 'CONNECTED' : 'FREE'}
                  </span>
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900, color: active ? '#FFFFFF' : '#475569', marginTop: 18 }}>
                  {t.name}
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 19, color: active ? '#CBD5E1' : '#334155', marginTop: 4 }}>
                  {t.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Code Window -> Live Vertical Reel Output */}
        <div style={{ display: 'flex', gap: 24, width: 900, alignItems: 'stretch' }}>
          <MacWindow title="scene.tsx" style={{ flex: 1.4 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, lineHeight: 1.65, color: '#CBD5E1' }}>
              <div><span style={{ color: '#F472B6' }}>export const</span> <span style={{ color: PALETTE.cyan }}>ViralReel</span> = () =&gt; {'{'}</div>
              <div style={{ paddingLeft: 20 }}><span style={{ color: '#F472B6' }}>const</span> frame = <span style={{ color: PALETTE.yellow }}>useCurrentFrame()</span>;</div>
              <div style={{ paddingLeft: 20 }}><span style={{ color: '#F472B6' }}>return</span> (</div>
              <div style={{ paddingLeft: 40 }}>&lt;<span style={{ color: PALETTE.green }}>Stage</span> glow=<span style={{ color: PALETTE.yellow }}>&quot;#F42C5E&quot;</span> /&gt;</div>
              <div style={{ paddingLeft: 40 }}>&lt;<span style={{ color: PALETTE.green }}>Captions</span> pill=<span style={{ color: PALETTE.yellow }}>&quot;word&quot;</span> /&gt;</div>
              <div style={{ paddingLeft: 20 }}>);</div>
              <div>{'}'};</div>
            </div>
          </MacWindow>

          {/* Mini 9:16 Live Preview Card */}
          <div
            style={{
              flex: 0.72,
              borderRadius: 28,
              border: `2px solid ${PALETTE.green}`,
              background: 'radial-gradient(circle at 50% 35%, rgba(34,211,238,0.35), #070A12 72%)',
              boxShadow: `0 20px 60px ${PALETTE.green}30`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
              transform: `scale(${0.86 + reelPop * 0.14})`,
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 16,
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: '4px 12px',
                borderRadius: 999,
                background: 'rgba(34,197,94,0.2)',
                color: '#86EFAC',
                border: `1px solid ${PALETTE.green}`,
              }}
            >
              9:16 LIVE
            </div>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${PALETTE.cyan}, ${PALETTE.indigo})`,
                boxShadow: `0 0 42px ${PALETTE.cyan}80`,
                transform: `scale(${0.92 + 0.08 * Math.sin(frame * 0.18)})`,
                marginBottom: 20,
              }}
            />
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 900, textAlign: 'center', color: '#FFFFFF' }}>
              RENDERED
              <br />
              <span style={{ color: PALETTE.yellow }}>FROM CODE</span>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 18, alignItems: 'flex-end', height: 28 }}>
              {[12, 22, 16, 26, 14, 24, 18].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 6,
                    height: Math.max(6, h * (0.45 + 0.55 * Math.abs(Math.sin(frame * 0.25 + i)))),
                    borderRadius: 3,
                    background: PALETTE.cyan,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 4: 3-Step Roadmap (29.20s - 32.10s -> 87 frames)
export const SceneRoadmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <AbsoluteFill>
      <StageBackground accent={PALETTE.indigo} secondaryAccent={PALETTE.pink} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 68px',
          paddingBottom: 180,
          transform: `scale(${interpolate(frame, [0, 87], [0.96, 1.03])})`,
        }}
      >
        <div style={{ marginBottom: 46, opacity: pop }}>
          <AccentHeadline prefix="The exact" accentText="3-step" accentColor={PALETTE.yellow} suffix="workflow" size={74} />
        </div>
        <MacWindow title="Antigravity · Roadmap" style={{ width: 880 }} accentBorder="rgba(99,102,241,0.45)">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {[
              { n: '01', t: 'Clone Editing Style', s: 'Analyze 1–3 viral videos → style-breakdown.md', c: PALETTE.pink, delay: 4 },
              { n: '02', t: 'Grill-Me Interview', s: 'Lock preferences into reusable editing skill', c: PALETTE.cyan, delay: 14 },
              { n: '03', t: 'Voiceover → Render', s: 'Animated UI cards, captions & SFX automatically', c: PALETTE.green, delay: 24 },
            ].map((step) => {
              const sp = spring({ frame: Math.max(0, frame - step.delay), fps, config: { damping: 14, stiffness: 190 } });
              return (
                <div
                  key={step.n}
                  style={{
                    transform: `translateX(${(1 - sp) * -40}px)`,
                    opacity: sp,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                    padding: '26px 28px',
                    borderRadius: 20,
                    background: 'rgba(255,255,255,0.04)',
                    border: `1.5px solid ${step.c}66`,
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 18,
                      background: step.c,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 900,
                      color: '#05060A',
                      flexShrink: 0,
                    }}
                  >
                    {step.n}
                  </div>
                  <div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>{step.t}</div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: PALETTE.slate, marginTop: 4 }}>{step.s}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </MacWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 5: STEP 01 — Folder Tree + Laser Scanline Analysis (32.10s - 46.30s -> 426 frames)
export const SceneStep1Scan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pushZoom = interpolate(frame, [0, 426], [1.0, 1.05]);
  const showScan = frame >= 150;
  const scanY = interpolate(frame, [160, 290], [0, 620], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mdPop = spring({ frame: Math.max(0, frame - 320), fps, config: { damping: 13, stiffness: 190 } });

  const treePop1 = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 190 } });
  const treePop2 = spring({ frame: Math.max(0, frame - 32), fps, config: { damping: 14, stiffness: 190 } });
  const treePop3 = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 14, stiffness: 190 } });

  return (
    <AbsoluteFill>
      <StageBackground accent={showScan ? PALETTE.pink : PALETTE.blue} secondaryAccent={PALETTE.cyan} watermark="01" />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 185,
          paddingLeft: 64,
          paddingRight: 64,
          transform: `scale(${pushZoom})`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 800,
            color: PALETTE.pink,
            letterSpacing: '0.16em',
            marginBottom: 14,
          }}
        >
          STEP 01 · CLONE A STYLE
        </div>
        <div style={{ marginBottom: 42 }}>
          <AccentHeadline
            prefix={showScan ? 'Analyze' : 'Drop into'}
            accentText={showScan ? 'every frame' : 'Style Reference'}
            accentColor={showScan ? PALETTE.pink : PALETTE.cyan}
            size={68}
          />
        </div>

        {!showScan ? (
          <MacWindow title="Antigravity · Workspace" style={{ width: 900 }} accentBorder="rgba(59,130,246,0.45)">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 26, padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <span style={{ fontSize: 42 }}>📁</span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>Viral Reel Studio</span>
              </div>
              <div style={{ marginLeft: 32, borderLeft: `3px solid ${PALETTE.blue}88`, paddingLeft: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { name: 'Raw Footage', note: 'voiceover.mp3', col: PALETTE.blue, pop: treePop1 },
                  { name: 'Style Reference', note: 'reel_01.mp4 · reel_02.mp4 · reel_03.mp4', col: PALETTE.pink, pop: treePop2, active: true },
                  { name: 'Export', note: 'final MP4 output', col: PALETTE.green, pop: treePop3 },
                ].map((f) => (
                  <div
                    key={f.name}
                    style={{
                      transform: `translateX(${(1 - f.pop) * 32}px)`,
                      opacity: f.pop,
                      padding: '22px 26px',
                      borderRadius: 18,
                      background: f.active ? `${f.col}20` : 'rgba(255,255,255,0.035)',
                      border: `2px solid ${f.active ? f.col : 'rgba(255,255,255,0.1)'}`,
                      boxShadow: f.active ? `0 12px 40px ${f.col}35` : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: '#FFFFFF' }}>
                        <span style={{ color: f.col, marginRight: 12 }}>■</span>
                        {f.name}
                      </span>
                      {f.active && (
                        <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: PALETTE.pink, background: `${PALETTE.pink}25`, padding: '5px 12px', borderRadius: 999 }}>
                          3 VIDEOS
                        </span>
                      )}
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 19, color: PALETTE.slate, marginTop: 6 }}>{f.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </MacWindow>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, width: '100%' }}>
            {/* Phone Scanner Mockup */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34 }}>
              <div
                style={{
                  width: 390,
                  height: 640,
                  borderRadius: 42,
                  border: `3px solid ${PALETTE.border}`,
                  background: 'radial-gradient(circle at 50% 42%, rgba(34,211,238,0.28), #070B14 72%)',
                  boxShadow: '0 30px 90px rgba(0,0,0,0.8)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 28,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PALETTE.cyan, letterSpacing: '0.12em', marginBottom: 18 }}>
                  REF_VIDEO.MP4
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 900, textAlign: 'center', lineHeight: 1.05, color: '#FFFFFF' }}>
                  MOTION
                  <br />
                  <span style={{ color: PALETTE.pink, fontFamily: FONT_SERIF, fontStyle: 'italic' }}>Magic</span>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 40, height: 36, alignItems: 'flex-end' }}>
                  {[16, 28, 20, 34, 24, 30, 18, 26].map((bh, i) => (
                    <div key={i} style={{ width: 8, height: bh, borderRadius: 4, background: PALETTE.yellow }} />
                  ))}
                </div>

                {/* Glowing Crimson Laser Scanline */}
                <div
                  style={{
                    position: 'absolute',
                    left: -10,
                    right: -10,
                    top: scanY,
                    height: 6,
                    background: PALETTE.pink,
                    boxShadow: `0 0 28px 8px ${PALETTE.pink}CC, 0 0 60px 16px ${PALETTE.pink}66`,
                  }}
                />
              </div>

              {/* Extracted Tags popping beside scanner */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { label: 'Cut Speed', val: '1.8s – 2.5s', at: 185, col: PALETTE.pink },
                  { label: 'Caption Style', val: 'Yellow Pill', at: 225, col: PALETTE.yellow },
                  { label: 'Colors', val: '#05060A · #F42C5E', at: 255, col: PALETTE.cyan },
                  { label: 'Zooms', val: '1.0 → 1.15x', at: 285, col: PALETTE.green },
                ].map((tag) => {
                  const tp = spring({ frame: Math.max(0, frame - tag.at), fps, config: { damping: 13, stiffness: 200 } });
                  return (
                    <div
                      key={tag.label}
                      style={{
                        transform: `translateX(${(1 - tp) * 40}px)`,
                        opacity: tp,
                        padding: '18px 26px',
                        borderRadius: 18,
                        background: 'rgba(13,17,23,0.94)',
                        border: `2px solid ${tag.col}`,
                        boxShadow: `0 10px 30px ${tag.col}28`,
                        minWidth: 320,
                      }}
                    >
                      <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PALETTE.slate }}>{tag.label}</div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 900, color: tag.col, marginTop: 4 }}>{tag.val}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Output style-breakdown.md badge */}
            <div
              style={{
                transform: `scale(${0.8 + mdPop * 0.2})`,
                opacity: mdPop,
                padding: '20px 38px',
                borderRadius: 20,
                background: 'rgba(34,197,94,0.16)',
                border: `2px solid ${PALETTE.green}`,
                fontFamily: FONT_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: '#86EFAC',
                boxShadow: `0 14px 44px ${PALETTE.green}35`,
              }}
            >
              ✓ Saved → style-breakdown.md
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
