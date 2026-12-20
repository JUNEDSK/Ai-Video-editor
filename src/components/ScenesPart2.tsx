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

// Scene 6: STEP 02 — White Flash Interrupt into "Master Style Sheet" (46.30s - 53.30s -> 210 frames)
export const SceneMasterStyleSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Signature white flash cut from style-breakdown.md!
  const flashOpacity = interpolate(frame, [0, 8, 22], [0.95, 0.4, 0], { extrapolateRight: 'clamp' });
  const cardPop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 14, stiffness: 170 } });
  const stampPop = spring({ frame: Math.max(0, frame - 125), fps, config: { damping: 11, stiffness: 220 } });

  return (
    <AbsoluteFill>
      <StageBackground accent={PALETTE.yellow} secondaryAccent={PALETTE.pink} watermark="02" />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 195,
          paddingLeft: 64,
          paddingRight: 64,
          transform: `scale(${interpolate(frame, [0, 210], [1.0, 1.05])})`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: PALETTE.yellow, letterSpacing: '0.16em', marginBottom: 14 }}>
          STEP 02 · GRILL-ME INTERVIEW
        </div>
        <div style={{ marginBottom: 42 }}>
          <AccentHeadline prefix="Lock into a" accentText="reusable skill" accentColor={PALETTE.yellow} size={70} />
        </div>

        {/* Contrast Pattern-Interrupt: Bright WHITE Master Style Sheet Card */}
        <div
          style={{
            width: 890,
            borderRadius: 34,
            background: '#FFFFFF',
            color: '#0A0A0E',
            padding: '50px 52px',
            boxShadow: '0 40px 120px rgba(255,255,255,0.22), 0 20px 80px rgba(0,0,0,0.6)',
            transform: `scale(${0.86 + cardPop * 0.14}) rotate(-1deg)`,
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #E2E8F0', paddingBottom: 24, marginBottom: 30 }}>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: '#64748B', letterSpacing: '0.1em' }}>
                MASTER STYLE SHEET
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 900, color: '#05060A', marginTop: 4 }}>
                Custom Editing Skill
              </div>
            </div>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: '#05060A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900 }}>
              A
            </div>
          </div>

          {/* Fonts Row */}
          <div style={{ marginBottom: 30 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: '#64748B', marginBottom: 12 }}>FONTS</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 36 }}>
              <span style={{ fontFamily: FONT_SANS, fontSize: 54, fontWeight: 900, color: '#05060A' }}>Aa Inter</span>
              <span style={{ fontFamily: FONT_SERIF, fontStyle: 'italic', fontSize: 54, fontWeight: 700, color: PALETTE.pink }}>Aa Serif</span>
            </div>
          </div>

          {/* Swatch Row */}
          <div style={{ marginBottom: 30 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: '#64748B', marginBottom: 14 }}>COLOR PALETTE</div>
            <div style={{ display: 'flex', gap: 16 }}>
              {['#05060A', PALETTE.pink, PALETTE.yellow, PALETTE.cyan, PALETTE.blue, PALETTE.green].map((c) => (
                <div
                  key={c}
                  style={{
                    flex: 1,
                    height: 76,
                    borderRadius: 16,
                    background: c,
                    border: '2px solid rgba(0,0,0,0.08)',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Transitions Row */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: '#64748B', marginBottom: 12 }}>TRANSITIONS &amp; MOTION</div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {['Spring Pop', 'Whip Slide', 'Laser Scan', 'White Flash', 'Yellow Pill'].map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '10px 22px',
                    borderRadius: 999,
                    background: '#F1F5F9',
                    border: '1.5px solid #CBD5E1',
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 800,
                    color: '#0F172A',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Saved As Rule Stamp */}
          <div
            style={{
              marginTop: 28,
              transform: `scale(${0.6 + stampPop * 0.4}) rotate(2deg)`,
              opacity: stampPop,
              padding: '18px 34px',
              borderRadius: 18,
              background: PALETTE.green,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 900,
              textAlign: 'center',
              boxShadow: `0 16px 40px ${PALETTE.green}55`,
            }}
          >
            ✓ Saved as Custom Editing Skill
          </div>
        </div>
      </AbsoluteFill>

      {/* Brief White Flash Overlay */}
      {flashOpacity > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: '#FFFFFF', opacity: flashOpacity, pointerEvents: 'none', zIndex: 90 }} />
      )}
    </AbsoluteFill>
  );
};

// Scene 7: STEP 03 — Voiceover -> Agent Prompt -> Live Progress Bars (53.30s - 65.40s -> 363 frames)
export const SceneStep3Build: React.FC = () => {
  const frame = useCurrentFrame();

  const fullPrompt = 'Build a 9:16 reel using my voiceover & style skill.';
  const typedLen = Math.floor(interpolate(frame, [28, 120], [0, fullPrompt.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const sendScale = frame >= 125 && frame <= 132 ? 0.88 : 1;

  const p1 = interpolate(frame, [145, 250], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p2 = interpolate(frame, [165, 290], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p3 = interpolate(frame, [185, 325], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <StageBackground accent={PALETTE.green} secondaryAccent={PALETTE.cyan} watermark="03" />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 195,
          paddingLeft: 64,
          paddingRight: 64,
          transform: `scale(${interpolate(frame, [0, 363], [1.0, 1.05])})`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: PALETTE.green, letterSpacing: '0.16em', marginBottom: 14 }}>
          STEP 03 · VOICEOVER → VIDEO
        </div>
        <div style={{ marginBottom: 42 }}>
          <AccentHeadline prefix="Hand it to" accentText="Antigravity" accentColor={PALETTE.green} size={72} />
        </div>

        <MacWindow title="Antigravity · Agent" style={{ width: 900 }} accentBorder="rgba(34,197,94,0.45)">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {/* Attached voiceover.mp3 + Style chip */}
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ padding: '14px 24px', borderRadius: 16, background: 'rgba(59,130,246,0.18)', border: `1.5px solid ${PALETTE.blue}`, display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT_MONO, fontSize: 22, color: '#93C5FD', fontWeight: 700 }}>
                <span>🎙</span>
                <span>voiceover.mp3</span>
              </div>
              <div style={{ padding: '14px 24px', borderRadius: 16, background: 'rgba(244,44,94,0.18)', border: `1.5px solid ${PALETTE.pink}`, display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT_MONO, fontSize: 22, color: '#FDA4AF', fontWeight: 700 }}>
                <span>🎨</span>
                <span>style-breakdown.md</span>
              </div>
            </div>

            {/* Prompt Input Box */}
            <div
              style={{
                background: '#06090F',
                border: '1.5px solid rgba(255,255,255,0.14)',
                borderRadius: 22,
                padding: '24px 26px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 600, color: '#FFFFFF', minHeight: 40 }}>
                {fullPrompt.slice(0, typedLen)}
                <span style={{ opacity: frame % 16 < 8 ? 1 : 0, color: PALETTE.green }}>|</span>
              </div>
              <div
                style={{
                  transform: `scale(${sendScale})`,
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: frame >= 126 ? PALETTE.green : '#FFFFFF',
                  color: '#05060A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 30,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                ↑
              </div>
            </div>

            {/* Live Building Progress Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 12 }}>
              {[
                { label: 'Animated UI Cards', pct: p1, col: PALETTE.cyan },
                { label: 'Kinetic Typography & Captions', pct: p2, col: PALETTE.yellow },
                { label: 'Sound Effects & Final Mix', pct: p3, col: PALETTE.green },
              ].map((bar) => (
                <div key={bar.label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 18, padding: '20px 24px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, marginBottom: 12 }}>
                    <span style={{ color: '#FFFFFF' }}>{bar.label}</span>
                    <span style={{ fontFamily: FONT_MONO, color: bar.col }}>{Math.round(bar.pct)}%</span>
                  </div>
                  <div style={{ width: '100%', height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.09)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${bar.pct}%`,
                        height: '100%',
                        borderRadius: 9,
                        background: `linear-gradient(90deg, ${bar.col}99, ${bar.col})`,
                        boxShadow: `0 0 20px ${bar.col}88`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MacWindow>

        <CursorPointer
          fromX={760}
          fromY={1040}
          toX={845}
          toY={622}
          startFrame={95}
          arriveFrame={122}
          clickFrame={126}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 8: X-Strike Rejection — No Premiere / CapCut / Timelines (65.40s - 71.90s -> 195 frames)
export const SceneNoTimelines: React.FC = () => {
  const frame = useCurrentFrame();

  const strike1 = interpolate(frame, [20, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const strike2 = interpolate(frame, [66, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shake = frame >= 20 && frame <= 38 ? Math.sin(frame * 2.4) * 8 : 0;

  return (
    <AbsoluteFill>
      <StageBackground accent={PALETTE.pink} secondaryAccent={PALETTE.pink} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 64px',
          paddingBottom: 170,
          transform: `translateX(${shake}px) scale(${interpolate(frame, [0, 195], [1.0, 1.07])})`,
        }}
      >
        <div style={{ position: 'relative', width: 900, marginBottom: 56 }}>
          <MacWindow title="Old Editor · Manual Timeline" accentBorder="rgba(244,44,94,0.45)">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, opacity: 0.72 }}>
              {[
                { lbl: 'V3  FX', w1: '40%', w2: '35%', c: '#8B5CF6' },
                { lbl: 'V2  TXT', w1: '65%', w2: '25%', c: '#3B82F6' },
                { lbl: 'V1  CAM', w1: '85%', w2: '10%', c: '#F59E0B' },
                { lbl: 'A1  VO', w1: '92%', w2: '5%', c: '#10B981' },
                { lbl: 'A2  SFX', w1: '28%', w2: '55%', c: '#EC4899' },
              ].map((row) => (
                <div key={row.lbl} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: PALETTE.slate, width: 90 }}>{row.lbl}</span>
                  <div style={{ flex: 1, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.06)', display: 'flex', gap: 8, padding: 4 }}>
                    <div style={{ width: row.w1, height: '100%', borderRadius: 6, background: row.c }} />
                    <div style={{ width: row.w2, height: '100%', borderRadius: 6, background: `${row.c}88` }} />
                  </div>
                </div>
              ))}
            </div>
          </MacWindow>

          {/* Diagonal Glowing Red Laser X-Strike */}
          <svg
            width="920"
            height="430"
            viewBox="0 0 920 430"
            style={{ position: 'absolute', left: -10, top: -10, pointerEvents: 'none' }}
          >
            <line
              x1="40"
              y1="30"
              x2={40 + 840 * strike1}
              y2={30 + 370 * strike1}
              stroke={PALETTE.pink}
              strokeWidth="22"
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 24px ${PALETTE.pink})` }}
            />
            <line
              x1="880"
              y1="30"
              x2={880 - 840 * strike2}
              y2={30 + 370 * strike2}
              stroke={PALETTE.pink}
              strokeWidth="22"
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 24px ${PALETTE.pink})` }}
            />
          </svg>
        </div>

        <AccentHeadline prefix="No timelines," accentText="no manual editing" accentColor={PALETTE.pink} size={74} />
        <div style={{ display: 'flex', gap: 18, marginTop: 34, flexWrap: 'wrap', justifyContent: 'center' }}>
          {['✕ Premiere Pro', '✕ CapCut Templates', '✕ Dragging Clips'].map((txt) => (
            <span
              key={txt}
              style={{
                padding: '14px 28px',
                borderRadius: 999,
                background: 'rgba(244,44,94,0.16)',
                border: `1.5px solid ${PALETTE.pink}`,
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: '#FDA4AF',
              }}
            >
              {txt}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 9: Preview + Export + CTA "Comment STYLE" (71.90s - 90.50s -> 558 frames)
export const SceneFinishAndCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isCTA = frame >= 300; // ~81.9s
  const phonePop = spring({ frame, fps, config: { damping: 13, stiffness: 180 } });
  const ctaPop = spring({ frame: Math.max(0, frame - 300), fps, config: { damping: 12, stiffness: 190 } });
  const btnScale = frame >= 364 && frame <= 372 ? 0.92 : 1;
  const dm1 = spring({ frame: Math.max(0, frame - 395), fps, config: { damping: 14, stiffness: 200 } });
  const dm2 = spring({ frame: Math.max(0, frame - 432), fps, config: { damping: 14, stiffness: 200 } });

  return (
    <AbsoluteFill>
      <StageBackground accent={isCTA ? PALETTE.pink : PALETTE.green} secondaryAccent={PALETTE.yellow} />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: isCTA ? 235 : 195,
          paddingLeft: 64,
          paddingRight: 64,
          transform: `scale(${interpolate(frame, [0, 558], [1.0, 1.05])})`,
        }}
      >
        {!isCTA ? (
          <>
            <div
              style={{
                transform: `scale(${phonePop})`,
                padding: '12px 30px',
                borderRadius: 999,
                background: 'rgba(34,197,94,0.2)',
                border: `2px solid ${PALETTE.green}`,
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 900,
                color: '#86EFAC',
                marginBottom: 34,
                boxShadow: `0 0 36px ${PALETTE.green}44`,
              }}
            >
              ✓ Finished Vertical MP4
            </div>

            {/* Finished Phone Preview Frame */}
            <div
              style={{
                width: 470,
                height: 760,
                borderRadius: 48,
                border: `3px solid ${PALETTE.green}`,
                background: 'radial-gradient(circle at 50% 38%, rgba(34,197,94,0.32), #070A12 72%)',
                boxShadow: `0 30px 100px ${PALETTE.green}35, 0 20px 60px rgba(0,0,0,0.8)`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: 36,
                transform: `scale(${0.88 + phonePop * 0.12})`,
                marginBottom: 42,
              }}
            >
              <div style={{ width: 150, height: 150, borderRadius: '50%', background: `radial-gradient(circle, ${PALETTE.green}, ${PALETTE.cyan})`, boxShadow: `0 0 60px ${PALETTE.green}80`, marginBottom: 34 }} />
              <div style={{ fontFamily: FONT_SANS, fontSize: 54, fontWeight: 900, textAlign: 'center', lineHeight: 1.05, color: '#FFFFFF' }}>
                MINUTES
                <br />
                <span style={{ fontFamily: FONT_SERIF, fontStyle: 'italic', color: PALETTE.yellow, fontSize: 44 }}>
                  not hours
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 46, height: 42, alignItems: 'flex-end' }}>
                {[18, 34, 24, 40, 28, 36, 20, 30].map((bh, i) => (
                  <div key={i} style={{ width: 10, height: Math.max(8, bh * (0.45 + 0.55 * Math.abs(Math.sin(frame * 0.22 + i)))), borderRadius: 5, background: PALETTE.green }} />
                ))}
              </div>
            </div>

            <div style={{ padding: '18px 34px', borderRadius: 18, background: 'rgba(13,17,23,0.92)', border: `1.5px solid ${PALETTE.border}`, fontFamily: FONT_MONO, fontSize: 24, color: '#CBD5E1', fontWeight: 700 }}>
              📁 Saved → <span style={{ color: PALETTE.green }}>Export/viral-reel.mp4</span>
            </div>
          </>
        ) : (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, transform: `scale(${0.86 + ctaPop * 0.14})`, opacity: ctaPop }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: PALETTE.yellow, letterSpacing: '0.16em' }}>
              GET THE EXACT SETUP
            </div>
            <AccentHeadline prefix="Want the exact" accentText="prompt setup?" accentColor={PALETTE.pink} size={76} />

            {/* Hero Comment STYLE Button */}
            <div
              style={{
                width: 860,
                padding: '44px 48px',
                borderRadius: 34,
                background: 'linear-gradient(180deg, rgba(19,24,35,0.96), rgba(11,15,23,0.98))',
                border: `2px solid ${PALETTE.pink}`,
                boxShadow: `0 24px 90px ${PALETTE.pink}44`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 28,
              }}
            >
              <div
                style={{
                  transform: `scale(${btnScale})`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  padding: '22px 54px',
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${PALETTE.pink}, #E11D48)`,
                  boxShadow: `0 16px 45px ${PALETTE.pink}66`,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 42, fontWeight: 900, color: '#FFFFFF' }}>Comment</span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 42,
                    fontWeight: 900,
                    padding: '6px 24px',
                    borderRadius: 16,
                    background: PALETTE.yellow,
                    color: '#05060A',
                  }}
                >
                  STYLE
                </span>
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: PALETTE.slate }}>
                I&apos;ll send the full workflow &amp; prompt blueprint
              </div>
            </div>

            {/* Stacked Social Proof DM Notifications */}
            <div style={{ width: 820, display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                { user: '@creator_alex', msg: 'STYLE', badge: 'LINK SENT ✓', pop: dm1 },
                { user: '@builds_with_ai', msg: 'STYLE', badge: 'DM SENT ✓', pop: dm2 },
              ].map((row) => (
                <div
                  key={row.user}
                  style={{
                    transform: `translateY(${(1 - row.pop) * 28}px)`,
                    opacity: row.pop,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '22px 28px',
                    borderRadius: 20,
                    background: 'rgba(13,17,23,0.92)',
                    border: `1.5px solid ${PALETTE.border}`,
                  }}
                >
                  <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 700, color: '#FFFFFF' }}>
                    {row.user} <span style={{ color: PALETTE.slate, margin: '0 8px' }}>commented</span>
                    <span style={{ color: PALETTE.yellow, fontWeight: 900 }}>{row.msg}</span>
                  </div>
                  <span style={{ padding: '6px 16px', borderRadius: 999, background: `${PALETTE.green}22`, border: `1px solid ${PALETTE.green}`, fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: '#86EFAC' }}>
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: '#CBD5E1', marginTop: 10 }}>
              Follow for more <span style={{ color: PALETTE.cyan }}>2026 AI Workflows</span>
            </div>

            <CursorPointer
              fromX={840}
              fromY={980}
              toX={640}
              toY={635}
              startFrame={330}
              arriveFrame={360}
              clickFrame={365}
            />
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
