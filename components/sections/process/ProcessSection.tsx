"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  cubicBezier,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

/**
 * 「一本ができるまで」体験セクション（試作：工程1「串」・工程2「刺す」）
 * 仕様：docs/process-experience-spec.md
 *
 * カウンター越しに職人の手元を見ている目線で、
 * スクロールに合わせて 串が置かれる → 具材が一つずつ刺さる を描く。
 * 表現：漆黒に金の線画（和風イラスト）
 */

const GOLD = "#d8c289";
const easeOut = cubicBezier(0.22, 1, 0.36, 1);

// ── 工程のタイミング（セクション内スクロール進捗 0〜1） ─────────────
const T = {
  titleOut: [0.06, 0.12],
  skewerDraw: [0.06, 0.26],
  skewerSettle: [0.06, 0.3],
  step1Text: [0.1, 0.16, 0.32, 0.37],
  piercing: [0.38, 0.9], // この区間で具材5つ
  step2Text: [0.37, 0.42, 0.9, 0.95],
  outro: [0.92, 0.98],
};

// 串の上の具材（奥＝持ち手側から順に刺さる）
const PIECES: { kind: "momo" | "negi"; x: number }[] = [
  { kind: "momo", x: 290 },
  { kind: "negi", x: 388 },
  { kind: "momo", x: 486 },
  { kind: "negi", x: 584 },
  { kind: "momo", x: 682 },
];
const TIP_X = 935; // 具材が入ってくる位置（串先の少し先）
const AXIS_Y = 330; // 串の高さ

const STEPS = ["串", "刺す", "焼く", "たれ・塩", "盛る"];

export function ProcessSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useMotionValue(0.93);
  const p = reduce ? still : scrollYProgress;

  // タイトル
  const titleOpacity = useTransform(p, T.titleOut, [1, 0]);
  const titleY = useTransform(p, T.titleOut, [0, -20]);

  // 工程1：串
  const skewerLen = useTransform(p, T.skewerDraw, [0, 1]);
  const skewerFill = useTransform(p, [0.2, 0.3], [0, 1]);
  const skewerFillOpacity = useTransform(skewerFill, (v) => v * 0.85);
  const skewerX = useTransform(p, T.skewerSettle, [160, 0], { ease: easeOut });
  const step1Opacity = useTransform(p, T.step1Text, [0, 1, 1, 0]);

  // 工程2：刺す
  const step2Opacity = useTransform(p, T.step2Text, [0, 1, 1, 0]);
  const count = useTransform(p, (v) => {
    const [a, b] = T.piercing;
    const n = Math.floor(((v - a) / (b - a)) * PIECES.length + 0.15);
    return Math.max(0, Math.min(PIECES.length, n));
  });

  // 締め
  const outroOpacity = useTransform(p, T.outro, [0, 1]);
  const ember = useTransform(p, [0.3, 1], [0.15, 0.6]);

  // 工程インジケーター
  const stepIndex = useTransform<number, number>(p, (v) => (v < 0.36 ? 0 : 1));

  return (
    <section
      ref={ref}
      id="process"
      aria-label="一本ができるまで"
      className={`relative bg-[#070605] ${reduce ? "h-[100svh]" : "h-[420vh]"}`}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* 奥の焼き台の炭あかり（次工程の予告） */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[55%]"
          style={{
            opacity: ember,
            background: "radial-gradient(ellipse 55% 60% at 50% 0%, rgba(178,74,52,0.55), rgba(120,40,20,0.15) 45%, transparent 75%)",
          }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[40%]"
          animate={reduce ? undefined : { opacity: [0.5, 0.85, 0.6, 0.9, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: "radial-gradient(ellipse 30% 40% at 50% 0%, rgba(255,140,70,0.18), transparent 70%)" }}
        />

        {/* タイトル */}
        <motion.div
          className="absolute inset-x-0 top-[16%] z-20 text-center"
          style={{ opacity: titleOpacity, y: titleY }}
        >
          <p className="font-en text-[13px] tracking-[0.45em] text-kinpakuSoft/70">PROCESS</p>
          <h2 className="mt-3 font-serif text-[28px] md:text-[42px] tracking-[0.18em] text-gold-gradient">一本ができるまで</h2>
          <p className="mt-4 text-[13px] md:text-[14px] tracking-[0.15em] text-warmwhite/60">
            カウンター越しに、職人の手元をご覧ください。
          </p>
        </motion.div>

        {/* 工程インジケーター */}
        <StepIndicator index={stepIndex} />

        {/* 線画 */}
        <div className="absolute inset-x-0 top-[22%] md:top-0 md:bottom-0 flex md:items-center justify-center px-0 md:px-10">
          <svg
            viewBox="0 0 1000 620"
            className="w-[118%] -mx-[9%] md:mx-0 md:w-full max-w-[1100px] shrink-0 overflow-visible"
            role="img"
            aria-label="まな板の上で、串に鶏ももとねぎが刺されていく様子"
          >
            <defs>
              <linearGradient id="bamboo" x1="0" x2="1">
                <stop offset="0" stopColor="#e9d8a4" />
                <stop offset="1" stopColor="#b8984f" />
              </linearGradient>
              <radialGradient id="momoFill" cx="0.4" cy="0.35" r="0.8">
                <stop offset="0" stopColor="#f4dccb" />
                <stop offset="0.6" stopColor="#e2b39d" />
                <stop offset="1" stopColor="#b9806a" />
              </radialGradient>
              <linearGradient id="negiFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#f3f1dc" />
                <stop offset="0.5" stopColor="#dfe3b8" />
                <stop offset="1" stopColor="#b9c48a" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <CuttingBoard />

            {/* 串 */}
            <motion.g style={{ x: skewerX }} filter="url(#glow)">
              <motion.path
                d={`M110,${AXIS_Y - 10} L160,${AXIS_Y - 10} L172,${AXIS_Y - 4} L870,${AXIS_Y - 4} L905,${AXIS_Y} L870,${AXIS_Y + 4} L172,${AXIS_Y + 4} L160,${AXIS_Y + 10} L110,${AXIS_Y + 10} Z`}
                fill="url(#bamboo)"
                fillOpacity={0}
                stroke={GOLD}
                strokeWidth={1.6}
                strokeLinejoin="round"
                style={{ pathLength: skewerLen, fillOpacity: skewerFillOpacity }}
              />
              {/* 竹の節 */}
              <motion.path
                d={`M134,${AXIS_Y - 10} L134,${AXIS_Y + 10}`}
                stroke="#8f7a3f"
                strokeWidth={1.4}
                style={{ opacity: skewerFill }}
              />
            </motion.g>

            {/* 具材 */}
            {PIECES.map((piece, i) => (
              <Piece key={i} index={i} kind={piece.kind} slotX={piece.x} progress={p} />
            ))}
          </svg>
        </div>

        {/* キャプション */}
        <Caption opacity={step1Opacity} no="其の一" title="串" text="まずは、一本の青竹串から。" />
        <Caption
          opacity={step2Opacity}
          no="其の二"
          title="刺す"
          text="大きさを揃え、火の通りを揃える。"
          sub={<PieceCounter count={count} />}
        />

        {/* 試作の締め：次工程の予告 */}
        <motion.div
          className="absolute inset-x-0 bottom-[26%] md:bottom-[10%] z-20 text-center"
          style={{ opacity: outroOpacity }}
        >
          <p className="font-serif text-[18px] md:text-[22px] tracking-[0.2em] text-warmwhite/90">次は、備長炭の上へ。</p>
          <p className="mt-2 text-[11px] tracking-[0.2em] text-warmwhite/40">（試作版はここまで）</p>
        </motion.div>

        {/* スキップ */}
        {!reduce && (
          <a
            href="#course"
            className="absolute right-4 top-[76px] md:top-auto md:bottom-6 md:right-8 z-30 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-[11px] tracking-[0.2em] text-warmwhite/60 backdrop-blur hover:text-kinpakuSoft"
          >
            スキップ →
          </a>
        )}
      </div>
    </section>
  );
}

/* ───────────── 部品 ───────────── */

/** まな板（カウンター越しに見下ろす台形） */
function CuttingBoard() {
  return (
    <g opacity={0.9}>
      <path d="M90,250 L910,250 L975,450 L25,450 Z" fill="#14100c" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} />
      <path d="M25,450 L975,450 L975,466 L25,466 Z" fill="#0d0a08" stroke={GOLD} strokeOpacity={0.25} strokeWidth={1} />
      {/* 木目 */}
      {[
        "M120,275 C300,268 520,282 880,272",
        "M100,300 C320,292 560,310 890,298",
        "M80,362 C280,352 600,372 920,358",
        "M60,392 C300,384 640,402 935,390",
        "M45,422 C260,414 620,432 955,420",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke={GOLD} strokeOpacity={0.12} strokeWidth={1} />
      ))}
      <ellipse cx="760" cy="410" rx="26" ry="6" fill="none" stroke={GOLD} strokeOpacity={0.1} />
      {/* 箸置き（カウンター手前） */}
      <g transform="translate(120 520)" opacity={0.55}>
        <path d="M0,0 C10,-10 30,-10 40,0 C30,8 10,8 0,0 Z" fill="none" stroke={GOLD} strokeWidth={1} />
        <path d="M-20,-6 L180,-22 M-18,2 L182,-14" stroke={GOLD} strokeWidth={1.2} strokeLinecap="round" />
      </g>
      <path d="M0,500 L1000,500" stroke={GOLD} strokeOpacity={0.2} />
    </g>
  );
}

/** 具材一つ：串先の上から降りてきて、串に沿って奥へ“トン”と収まる */
function Piece({
  index,
  kind,
  slotX,
  progress,
}: {
  index: number;
  kind: "momo" | "negi";
  slotX: number;
  progress: MotionValue<number>;
}) {
  const [a0, b0] = T.piercing;
  const w = (b0 - a0) / PIECES.length;
  const a = a0 + w * index;
  const b = a + w;

  const x = useTransform(
    progress,
    [a, a + w * 0.35, a + w * 0.8, a + w * 0.9, b],
    [TIP_X, TIP_X, slotX - 8, slotX + 2, slotX],
    { ease: easeOut }
  );
  const y = useTransform(progress, [a, a + w * 0.35], [AXIS_Y - 120, AXIS_Y], { ease: easeOut });
  const opacity = useTransform(progress, [a, a + w * 0.15], [0, 1]);
  const draw = useTransform(progress, [a, a + w * 0.3], [0, 1]);
  const fill = useTransform(progress, [a + w * 0.2, a + w * 0.5], [0, 0.72]);
  const rotate = useTransform(progress, [a, a + w * 0.35], [kind === "momo" ? -14 : 10, 0]);
  // 収まった瞬間に金のきらめき
  const flash = useTransform(progress, [a + w * 0.85, a + w * 0.92, b + w * 0.4], [0, 0.9, 0]);

  return (
    <motion.g style={{ x, y, opacity, rotate }}>
      <motion.circle r={kind === "momo" ? 72 : 52} fill="none" stroke={GOLD} strokeWidth={1} style={{ opacity: flash }} />
      {kind === "momo" ? <Momo draw={draw} fill={fill} /> : <Negi draw={draw} fill={fill} />}
    </motion.g>
  );
}

function Momo({ draw, fill }: { draw: MotionValue<number>; fill: MotionValue<number> }) {
  return (
    <g filter="url(#glow)">
      <motion.path
        d="M-56,-14 C-62,-34 -44,-46 -22,-42 C-12,-50 8,-48 16,-42 C34,-50 58,-36 56,-16 C64,-4 60,14 52,22 C50,38 30,46 12,40 C-4,48 -26,46 -36,36 C-54,36 -62,18 -56,4 C-62,-4 -60,-10 -56,-14 Z"
        fill="url(#momoFill)"
        stroke={GOLD}
        strokeWidth={1.6}
        style={{ pathLength: draw, fillOpacity: fill }}
      />
      {/* 皮と繊維の線 */}
      <motion.path d="M-40,-30 C-15,-40 15,-40 40,-30" fill="none" stroke="#fff4d8" strokeOpacity={0.55} strokeWidth={1.2} style={{ pathLength: draw }} />
      <motion.path d="M-36,18 C-10,26 18,24 40,12" fill="none" stroke="#8a4a3c" strokeOpacity={0.6} strokeWidth={1} style={{ pathLength: draw }} />
      <motion.path d="M-46,-4 C-40,4 -38,10 -42,18 M44,-6 C40,2 40,10 46,16" fill="none" stroke="#8a4a3c" strokeOpacity={0.45} strokeWidth={1} style={{ pathLength: draw }} />
      <motion.path d="M-20,-8 C-6,-2 10,-4 22,-10" fill="none" stroke="#8a4a3c" strokeOpacity={0.4} strokeWidth={1} style={{ pathLength: draw }} />
    </g>
  );
}

function Negi({ draw, fill }: { draw: MotionValue<number>; fill: MotionValue<number> }) {
  return (
    <g filter="url(#glow)">
      <motion.path
        d="M-26,-34 L26,-34 C34,-34 36,-18 36,0 C36,18 34,34 26,34 L-26,34 C-34,34 -36,18 -36,0 C-36,-18 -34,-34 -26,-34 Z"
        fill="url(#negiFill)"
        stroke={GOLD}
        strokeWidth={1.6}
        style={{ pathLength: draw, fillOpacity: fill }}
      />
      {/* 切り口の年輪 */}
      <motion.ellipse cx={28} cy={0} rx={8} ry={34} fill="none" stroke={GOLD} strokeWidth={1.1} style={{ pathLength: draw }} />
      <motion.ellipse cx={28} cy={0} rx={5} ry={22} fill="none" stroke="#9aa86a" strokeWidth={1} style={{ pathLength: draw }} />
      <motion.ellipse cx={28} cy={0} rx={2.5} ry={10} fill="none" stroke="#9aa86a" strokeWidth={1} style={{ pathLength: draw }} />
      {/* 縦の筋 */}
      <motion.path d="M-24,-26 L-24,26 M-8,-30 L-8,30 M8,-30 L8,30" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1} style={{ pathLength: draw }} />
    </g>
  );
}

function Caption({
  opacity,
  no,
  title,
  text,
  sub,
}: {
  opacity: MotionValue<number>;
  no: string;
  title: string;
  text: string;
  sub?: React.ReactNode;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 bottom-[24%] md:bottom-[11%] z-20 px-6 text-center"
      style={{ opacity }}
      aria-live="polite"
    >
      <p className="font-serif text-[13px] tracking-[0.4em] text-kinpakuSoft/70">{no}</p>
      <p className="mt-1 font-display text-[40px] md:text-[52px] leading-none text-kinpakuSoft">{title}</p>
      <p className="mt-4 font-serif text-[15px] md:text-[18px] tracking-[0.18em] text-warmwhite/85">{text}</p>
      {sub}
    </motion.div>
  );
}

function PieceCounter({ count }: { count: MotionValue<number> }) {
  const labels = PIECES.map((p) => (p.kind === "momo" ? "もも" : "ねぎ"));
  return (
    <div className="mt-4 flex justify-center gap-2 text-[12px] tracking-[0.15em]">
      {labels.map((l, i) => (
        <CounterDot key={i} label={l} index={i} count={count} />
      ))}
    </div>
  );
}

function CounterDot({ label, index, count }: { label: string; index: number; count: MotionValue<number> }) {
  const opacity = useTransform(count, (c) => (c > index ? 1 : 0.25));
  const color = useTransform(count, (c) => (c > index ? GOLD : "#faf8f5"));
  return (
    <motion.span style={{ opacity, color }} className="flex items-center gap-2">
      {index > 0 && <span className="text-warmwhite/30">・</span>}
      {label}
    </motion.span>
  );
}

function StepIndicator({ index }: { index: MotionValue<number> }) {
  return (
    <nav
      aria-label="工程"
      className="absolute left-4 md:left-10 top-1/2 z-20 -translate-y-1/2 hidden sm:flex flex-col gap-5"
    >
      {STEPS.map((s, i) => (
        <StepItem key={s} label={s} i={i} index={index} />
      ))}
    </nav>
  );
}

function StepItem({ label, i, index }: { label: string; i: number; index: MotionValue<number> }) {
  const opacity = useTransform(index, (v) => (v === i ? 1 : v > i ? 0.55 : 0.2));
  const scale = useTransform(index, (v) => (v === i ? 1 : 0.6));
  return (
    <motion.div className="flex items-center gap-3" style={{ opacity }}>
      <motion.span className="block h-2 w-2 rotate-45 border border-kinpakuSoft bg-kinpakuSoft/60" style={{ scale }} />
      <span className="font-serif text-[13px] tracking-[0.25em] text-warmwhite">{label}</span>
    </motion.div>
  );
}
