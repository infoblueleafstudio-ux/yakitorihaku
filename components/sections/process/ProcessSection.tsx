"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  cubicBezier,
  type MotionValue,
} from "framer-motion";
import { useRef, useState } from "react";
import { ReserveButton } from "@/components/common/ReserveButton";

/**
 * 「一本ができるまで」体験セクション（全工程版）
 * 仕様：docs/process-experience-spec.md
 *
 * カウンター越しに職人の手元を見ている目線で、スクロールに合わせて
 *   串 → 刺す → 焼く → たれ／塩（お客様が選ぶ）→ 盛る → 予約へ
 * を描く。表現：漆黒に金の線画（和風イラスト）
 */

const GOLD = "#d8c289";
const easeOut = cubicBezier(0.22, 1, 0.36, 1);
const easeInOut = cubicBezier(0.65, 0, 0.35, 1);

type Season = "tare" | "shio";
type Range = [number, number];

// ── 工程のタイミング（セクション内スクロール進捗 0〜1） ─────────────
const T = {
  titleOut: [0.025, 0.05] as Range,
  // 其の一 串
  skewerDraw: [0.03, 0.11] as Range,
  skewerFill: [0.09, 0.13] as Range,
  step1Text: [0.05, 0.07, 0.14, 0.16],
  // 其の二 刺す
  piercing: [0.17, 0.38] as Range,
  step2Text: [0.16, 0.18, 0.39, 0.41],
  // 其の三 焼く
  toGrill: [0.4, 0.45] as Range, // まな板 → 焼き台
  grilling: [0.44, 0.6] as Range, // 焼き色
  step3Text: [0.41, 0.44, 0.6, 0.62],
  // 其の四 たれ・塩
  step4Text: [0.62, 0.64, 0.78, 0.8],
  seasoning: [0.655, 0.775] as Range, // たれ／塩の区間（この間に壺 or 塩振り）
  // たれ：壺にくぐらせる（持ち上げ→縦にして壺へ→くぐらせる→引き上げ→焼き台へ戻す）
  dip: [0.655, 0.675, 0.695, 0.715, 0.735, 0.75, 0.775],
  tareGlaze: [0.69, 0.712] as Range,
  // 塩：塩入れを左右に振りながら振りかける
  salt: [0.665, 0.77] as Range,
  // 其の五 盛る
  toPlate: [0.8, 0.86] as Range,
  step5Text: [0.81, 0.84, 0.9, 0.92],
  // 予約へ
  cta: [0.91, 0.95] as Range,
};

/** 進捗 → 今いる工程（0:串 1:刺す 2:焼く 3:たれ塩 4:盛る 5:予約） */
const phaseOf = (v: number) =>
  v < 0.16 ? 0 : v < 0.4 ? 1 : v < 0.62 ? 2 : v < 0.8 ? 3 : v < 0.91 ? 4 : 5;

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
const SEASON_LABEL: Record<Season, string> = { tare: "たれ", shio: "塩" };

export function ProcessSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useMotionValue(0.97);
  const p = reduce ? still : scrollYProgress;

  const [phase, setPhase] = useState(reduce ? 5 : 0);
  const [season, setSeason] = useState<Season | null>(null);
  useMotionValueEvent(p, "change", (v) => setPhase(phaseOf(v)));
  // 選ばれないまま先へ進んだら、おすすめの「たれ」で仕上げる
  const chosen: Season = season ?? "tare";
  // 切り替え時に固定値⇔MotionValue が混ざらないよう、0 も MotionValue で持つ
  const zero = useMotionValue(0);

  // タイトル
  const titleOpacity = useTransform(p, T.titleOut, [1, 0]);
  const titleY = useTransform(p, T.titleOut, [0, -20]);

  // 其の一 串
  const skewerLen = useTransform(p, T.skewerDraw, [0, 1]);
  const skewerFill = useTransform(p, T.skewerFill, [0, 1]);
  const skewerFillOpacity = useTransform(skewerFill, (v) => v * 0.85);
  const skewerX = useTransform(p, [T.skewerDraw[0], T.skewerFill[1]], [160, 0], { ease: easeOut });

  // 舞台：まな板 → 焼き台 → 器
  const boardOpacity = useTransform(p, T.toGrill, [1, 0]);
  const grillOpacity = useTransform(p, [T.toGrill[0], T.toGrill[1], T.toPlate[0], T.toPlate[1]], [0, 1, 1, 0]);
  // たれ：壺に入れている間は焼き台を引かせる
  const D = T.dip;
  const grillOpacityTare = useTransform(
    p,
    [T.toGrill[0], T.toGrill[1], D[0], D[1], D[5], D[6], T.toPlate[0], T.toPlate[1]],
    [0, 1, 1, 0.12, 0.12, 1, 1, 0]
  );
  const potOpacity = useTransform(p, [D[0], D[1] - 0.01, D[5] + 0.01, D[6]], [0, 1, 1, 0]);
  const dripOpacity = useTransform(p, [D[4] - 0.005, D[4], D[5], D[5] + 0.006], [0, 1, 1, 0]);
  const plateOpacity = useTransform(p, [T.toPlate[0] + 0.02, T.toPlate[1]], [0, 1]);
  const heat = useTransform(p, [T.toGrill[0], T.grilling[0] + 0.03, T.grilling[1], T.seasoning[1], T.toPlate[0] + 0.02], [0, 1, 1, 0.95, 0]);

  // 串全体の動き：焼き台で少し持ち上がり、器へ斜めに置かれる
  const rigY = useTransform(p, [T.toGrill[0], T.toGrill[1], T.toPlate[0], T.toPlate[1]], [0, -8, -8, 18], { ease: easeInOut });
  const rigRotate = useTransform(p, T.toPlate, [0, -7], { ease: easeInOut });
  const rigScale = useTransform(p, T.toPlate, [1, 0.88], { ease: easeInOut });
  // 焼いている間、職人が串を返す（ごく小さく上下に揺れる）
  const turn = useTransform(p, [0.47, 0.49, 0.51, 0.53, 0.55, 0.57], [0, -6, 0, -6, 0, 0]);
  const rigYTotal = useTransform([rigY, turn], ([a, b]: number[]) => a + b);
  // たれ：縦にして壺へ
  const rigYTare = useTransform(
    p,
    [T.toGrill[0], T.toGrill[1], D[0], D[1], D[2], D[3], D[4], D[5], D[6], T.toPlate[0], T.toPlate[1]],
    [0, -8, -8, -140, 110, 110, -140, -140, -8, -8, 18],
    { ease: easeInOut }
  );
  const dunk = useTransform(p, [D[2], D[2] + 0.006, D[2] + 0.012, D[2] + 0.018, D[3]], [0, 10, 0, 10, 0]);
  const rigYTareTotal = useTransform([rigYTare, turn, dunk], ([a, b, c]: number[]) => a + b + c);
  const rigRotateTare = useTransform(p, [D[0], D[1], D[5], D[6], T.toPlate[0], T.toPlate[1]], [0, 90, 90, 0, 0, -7], { ease: easeInOut });
  const rigScaleTare = useTransform(p, [D[0], D[1], D[5], D[6], T.toPlate[0], T.toPlate[1]], [1, 0.42, 0.42, 1, 1, 0.88], { ease: easeInOut });
  // 塩：塩入れが左右に動く
  const shakerX = useTransform(p, [T.salt[0], 0.7, 0.735, T.salt[1]], [300, 690, 320, 680], { ease: easeInOut });
  const shakerOpacity = useTransform(p, [T.seasoning[0], T.salt[0], T.salt[1], T.seasoning[1] + 0.005], [0, 1, 1, 0]);

  // 焼き色・たれ・塩
  const grilled = useTransform(p, T.grilling, [0, 1]);
  const tipChar = useTransform(grilled, [0, 1], [0, 0.7]);
  const tareAmt = useTransform(p, T.tareGlaze, [0, 1]);
  const shioAmt = useTransform(p, T.salt, [0, 1]);
  const steam = useTransform(p, [T.toPlate[1], T.toPlate[1] + 0.03], [0, 1]);

  // キャプション
  const step1Opacity = useTransform(p, T.step1Text, [0, 1, 1, 0]);
  const step2Opacity = useTransform(p, T.step2Text, [0, 1, 1, 0]);
  const step3Opacity = useTransform(p, T.step3Text, [0, 1, 1, 0]);
  const step4Opacity = useTransform(p, T.step4Text, [0, 1, 1, 0]);
  const step5Opacity = useTransform(p, T.step5Text, [0, 1, 1, 0]);
  const ctaOpacity = useTransform(p, T.cta, [0, 1]);
  const ctaY = useTransform(p, T.cta, [24, 0]);
  const count = useTransform(p, (v) => {
    const [a, b] = T.piercing;
    const n = Math.floor(((v - a) / (b - a)) * PIECES.length + 0.15);
    return Math.max(0, Math.min(PIECES.length, n));
  });

  // 奥の炭あかり（焼きの時に最も強く）
  const ember = useTransform(p, [0, 0.4, 0.5, 0.78, 0.86], [0.12, 0.3, 0.75, 0.6, 0.15]);

  return (
    <section
      ref={ref}
      id="process"
      aria-label="一本ができるまで"
      className={`relative bg-[#070605] ${reduce ? "h-[100svh]" : "h-[1000vh]"}`}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* 奥の焼き台の炭あかり */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[60%]"
          style={{
            opacity: ember,
            background:
              "radial-gradient(ellipse 55% 60% at 50% 0%, rgba(178,74,52,0.55), rgba(120,40,20,0.15) 45%, transparent 75%)",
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
        <motion.div className="absolute inset-x-0 top-[16%] z-20 text-center" style={{ opacity: titleOpacity, y: titleY }}>
          <p className="font-en text-[13px] tracking-[0.45em] text-kinpakuSoft/70">PROCESS</p>
          <h2 className="mt-3 font-serif text-[28px] md:text-[42px] tracking-[0.18em] text-gold-gradient">一本ができるまで</h2>
          <p className="mt-4 text-[13px] md:text-[14px] tracking-[0.15em] text-warmwhite/60">
            カウンター越しに、職人の手元をご覧ください。
          </p>
        </motion.div>

        <StepIndicator phase={phase} />

        {/* 線画 */}
        <div className="absolute inset-x-0 top-[16%] md:top-0 md:bottom-0 md:pb-[12vh] flex md:items-center justify-center px-0 md:px-10">
          <svg
            viewBox="0 0 1000 620"
            className="w-[118%] -mx-[9%] md:mx-0 md:w-full max-w-[1100px] shrink-0 overflow-visible"
            role="img"
            aria-label="串に鶏ももとねぎを刺し、備長炭で焼き、たれまたは塩で仕上げて器に盛る様子"
          >
            <Defs />

            <motion.g style={{ opacity: boardOpacity }}>
              <CuttingBoard />
            </motion.g>
            <motion.g style={{ opacity: chosen === "tare" ? grillOpacityTare : grillOpacity }}>
              <Grill heat={heat} animate={!reduce} />
            </motion.g>
            {/* たれ壺（奥側：口の中） */}
            <motion.g style={{ opacity: chosen === "tare" ? potOpacity : zero }}>
              <PotBack />
            </motion.g>
            <motion.g style={{ opacity: plateOpacity }}>
              <Plate showLemon={chosen === "shio"} />
            </motion.g>

            {/* 串と具材 */}
            <g clipPath="url(#rigClip)">
            <motion.g
              style={
                chosen === "tare"
                  ? { y: rigYTareTotal, rotate: rigRotateTare, scale: rigScaleTare }
                  : { y: rigYTotal, rotate: rigRotate, scale: rigScale }
              }
            >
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
                <motion.path d={`M134,${AXIS_Y - 10} L134,${AXIS_Y + 10}`} stroke="#8f7a3f" strokeWidth={1.4} style={{ opacity: skewerFill }} />
                {/* 串先の焦げ */}
                <motion.path
                  d={`M800,${AXIS_Y - 4} L870,${AXIS_Y - 4} L905,${AXIS_Y} L870,${AXIS_Y + 4} L800,${AXIS_Y + 4} Z`}
                  fill="#3a2410"
                  style={{ opacity: tipChar }}
                />
              </motion.g>

              {PIECES.map((piece, i) => (
                <Piece
                  key={i}
                  index={i}
                  kind={piece.kind}
                  slotX={piece.x}
                  progress={p}
                  grilled={grilled}
                  tare={tareAmt}
                  shio={shioAmt}
                  chosen={chosen}
                />
              ))}
            </motion.g>
            </g>

            {/* たれ壺（手前側：胴） */}
            <motion.g style={{ opacity: chosen === "tare" ? potOpacity : zero }}>
              <PotFront />
            </motion.g>
            <motion.g style={{ opacity: chosen === "tare" ? dripOpacity : zero }}>
              <TareDrips animate={!reduce} />
            </motion.g>

            {/* 塩がはらはら落ちる */}
            <motion.g style={{ opacity: chosen === "shio" ? shakerOpacity : zero, x: shakerX }}>
              <SaltShaker animate={!reduce} />
            </motion.g>

            {/* 器の湯気 */}
            <motion.g style={{ opacity: steam }}>
              <Steam animate={!reduce} />
            </motion.g>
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
        <Caption opacity={step3Opacity} no="其の三" title="焼く" text="備長炭の遠赤外線で、芯までふっくら。" />
        <Caption
          opacity={step4Opacity}
          no="其の四"
          title={season ? SEASON_LABEL[season] : "たれ・塩"}
          text={
            season === "tare"
              ? "継ぎ足しのたれに、くぐらせて。"
              : season === "shio"
              ? "塩をひと振り、素材の味をまっすぐに。"
              : "たれにしますか？ 塩にしますか？"
          }
          sub={<SeasonChoice season={season} onChoose={setSeason} active={phase === 3} />}
        />
        <Caption opacity={step5Opacity} no="其の五" title="盛る" text="お待たせしました。" />

        {/* 予約へ */}
        <motion.div
          className={`absolute inset-x-0 bottom-[15%] md:bottom-[5%] z-30 px-6 text-center ${phase === 5 ? "" : "pointer-events-none"}`}
          style={{ opacity: ctaOpacity, y: ctaY }}
        >
          <p className="font-serif text-[22px] md:text-[30px] tracking-[0.22em] text-gold-gradient">この一本を、お店で。</p>
          <p className="mt-3 text-[13px] tracking-[0.12em] text-warmwhite/60">炭の音と香りの中で、<br className="md:hidden" />焼きたてをお召し上がりください。</p>
          <div className="mt-7 flex flex-col items-center gap-4">
            <ReserveButton size="lg" label={`${SEASON_LABEL[chosen]}で一本、予約する`} />
            <a
              href="/menu"
              className="font-serif text-[13px] tracking-[0.2em] text-warmwhite/70 underline decoration-kinpakuSoft/40 underline-offset-8 hover:text-kinpakuSoft"
            >
              お品書きを見る
            </a>
          </div>
        </motion.div>

        {/* スキップ */}
        {!reduce && phase < 5 && (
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

/* ───────────── 舞台 ───────────── */

function Defs() {
  return (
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
      {/* 焼き色 */}
      <radialGradient id="grilledFill" cx="0.45" cy="0.3" r="0.85">
        <stop offset="0" stopColor="#e0a35a" />
        <stop offset="0.55" stopColor="#b8702e" />
        <stop offset="1" stopColor="#6b3512" />
      </radialGradient>
      {/* たれの照り */}
      <linearGradient id="tareFill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#a8541c" />
        <stop offset="0.6" stopColor="#6e2c0c" />
        <stop offset="1" stopColor="#3d1505" />
      </linearGradient>
      <radialGradient id="coal" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#ffb36b" />
        <stop offset="0.45" stopColor="#d4482a" />
        <stop offset="1" stopColor="#2a0d06" />
      </radialGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      {/* 壺の底より下は描かない（串先が壺の下から突き出ないように） */}
      <clipPath id="rigClip">
        <rect x="-200" y="-300" width="1400" height="825" />
      </clipPath>
      <linearGradient id="potGlaze" x1="0" x2="1">
        <stop offset="0" stopColor="#1c120c" />
        <stop offset="0.35" stopColor="#3a2416" />
        <stop offset="0.55" stopColor="#24170f" />
        <stop offset="1" stopColor="#0c0806" />
      </linearGradient>
      <filter id="blur6">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>
  );
}

/** まな板（カウンター越しに見下ろす台形） */
function CuttingBoard() {
  return (
    <g opacity={0.9}>
      <path d="M90,250 L910,250 L975,450 L25,450 Z" fill="#14100c" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} />
      <path d="M25,450 L975,450 L975,466 L25,466 Z" fill="#0d0a08" stroke={GOLD} strokeOpacity={0.25} strokeWidth={1} />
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
      <Counter />
    </g>
  );
}

/** カウンター手前（箸置き・縁） */
function Counter() {
  return (
    <>
      <g transform="translate(120 520)" opacity={0.55}>
        <path d="M0,0 C10,-10 30,-10 40,0 C30,8 10,8 0,0 Z" fill="none" stroke={GOLD} strokeWidth={1} />
        <path d="M-20,-6 L180,-22 M-18,2 L182,-14" stroke={GOLD} strokeWidth={1.2} strokeLinecap="round" />
      </g>
      <path d="M0,500 L1000,500" stroke={GOLD} strokeOpacity={0.2} />
    </>
  );
}

/** 焼き台：箱の中に備長炭。熱に応じて赤く脈打ち、煙と火の粉が上がる */
function Grill({ heat, animate }: { heat: MotionValue<number>; animate: boolean }) {
  const coals = [
    [270, 372, 38], [330, 380, 30], [385, 370, 42], [450, 382, 34], [510, 371, 40],
    [575, 381, 32], [635, 372, 38], [700, 380, 30], [755, 372, 34],
  ];
  return (
    <g>
      {/* 箱 */}
      <path d="M215,352 L785,352 L800,400 L200,400 Z" fill="#0f0b09" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.2} />
      <path d="M200,400 L800,400 L800,470 L200,470 Z" fill="#120d0a" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} />
      {/* 箱の正面の銅の帯 */}
      <path d="M200,418 L800,418 M200,452 L800,452" stroke="#a86b43" strokeOpacity={0.45} strokeWidth={1} />
      {/* 炭 */}
      <motion.g style={{ opacity: heat }}>
        <ellipse cx="500" cy="376" rx="300" ry="26" fill="#d4482a" opacity={0.45} filter="url(#blur6)" />
        {coals.map(([x, y, w], i) => (
          <motion.ellipse
            key={i}
            cx={x}
            cy={y}
            rx={w / 2}
            ry={9}
            fill="url(#coal)"
            stroke="#ffb36b"
            strokeOpacity={0.5}
            strokeWidth={0.8}
            animate={animate ? { opacity: [0.75, 1, 0.8, 1, 0.75] } : undefined}
            transition={{ duration: 2.4 + (i % 3) * 0.7, repeat: Infinity, delay: i * 0.23, ease: "easeInOut" }}
          />
        ))}
      </motion.g>
      {/* 煙と火の粉 */}
      <motion.g style={{ opacity: heat }}>
        <Smoke animate={animate} />
        <Embers animate={animate} />
      </motion.g>
      <Counter />
    </g>
  );
}

function Smoke({ animate }: { animate: boolean }) {
  const xs = [300, 420, 520, 620, 720];
  return (
    <g>
      {xs.map((x, i) => (
        <motion.path
          key={i}
          d={`M${x},350 C${x - 20},310 ${x + 25},280 ${x},240 C${x - 22},205 ${x + 20},180 ${x - 5},140`}
          fill="none"
          stroke="#f3ede2"
          strokeWidth={10}
          strokeLinecap="round"
          filter="url(#blur6)"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={animate ? { opacity: [0, 0.22, 0], pathLength: [0.1, 1, 1], y: [0, -30, -60] } : { opacity: 0.12 }}
          transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.9, ease: "easeOut" }}
        />
      ))}
    </g>
  );
}

function Embers({ animate }: { animate: boolean }) {
  // 決まった配置（毎回同じ動き）
  const sparks = Array.from({ length: 14 }, (_, i) => ({
    x: 240 + ((i * 137) % 540),
    d: 1.6 + ((i * 7) % 10) / 6,
    delay: (i * 0.37) % 3,
    drift: ((i % 5) - 2) * 14,
  }));
  if (!animate) return null;
  return (
    <g>
      {sparks.map((s, i) => (
        <motion.circle
          key={i}
          cx={s.x}
          cy={360}
          r={1.8}
          fill="#ffcf8a"
          animate={{ y: [0, -170], x: [0, s.drift], opacity: [0, 1, 0] }}
          transition={{ duration: s.d, repeat: Infinity, delay: s.delay, ease: "easeOut" }}
        />
      ))}
    </g>
  );
}

/** 塩入れ（竹筒）：小刻みに振りながら、口から塩がこぼれ落ちる。x=0 が口の位置 */
function SaltShaker({ animate }: { animate: boolean }) {
  const grains = Array.from({ length: 22 }, (_, i) => ({
    dx: ((i * 37) % 30) - 15,
    delay: (i * 0.09) % 0.8,
    d: 0.55 + ((i * 13) % 6) / 20,
    drift: ((i * 17) % 20) - 10,
  }));
  return (
    <g>
      {/* こぼれる塩 */}
      {grains.map((g, i) => (
        <motion.rect
          key={i}
          x={g.dx}
          y={198}
          width={3.4}
          height={3.4}
          fill="#ffffff"
          animate={animate ? { y: [0, 80], x: [0, g.drift], opacity: [0, 1, 0.9, 0] } : { opacity: 0 }}
          transition={{ duration: g.d, repeat: Infinity, delay: g.delay, ease: "easeIn" }}
        />
      ))}
      {/* 竹筒の塩入れ（振る動き） */}
      <motion.g
        style={{ originX: "0px", originY: "190px" }}
        animate={animate ? { rotate: [-24, -36, -24] } : undefined}
        transition={{ duration: 0.32, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform="translate(0 190) rotate(-150)">
          <rect x={-17} y={0} width={34} height={96} rx={6} fill="url(#bamboo)" fillOpacity={0.85} stroke={GOLD} strokeWidth={1.4} />
          <path d="M-17,34 L17,34 M-17,70 L17,70" stroke="#8f7a3f" strokeWidth={1.4} />
          <ellipse cx={0} cy={0} rx={17} ry={4} fill="#f6f2e6" stroke={GOLD} strokeWidth={1} />
          {[-8, 0, 8].map((x) => (
            <circle key={x} cx={x} cy={0} r={1.3} fill="#8f7a3f" />
          ))}
        </g>
      </motion.g>
      {/* 手の気配（袖口の線） */}
      <path d="M40,60 C70,40 120,30 170,40" fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} />
    </g>
  );
}

/** たれ壺（奥側）：口と、たれの表面 */
function PotBack() {
  return (
    <g transform="translate(507 350) scale(0.72) translate(-507 -300)">
      <ellipse cx="507" cy="300" rx="74" ry="14" fill="#2a1306" stroke={GOLD} strokeWidth={1.4} />
      <ellipse cx="507" cy="301" rx="62" ry="9" fill="url(#tareFill)" />
      <ellipse cx="490" cy="299" rx="20" ry="2.5" fill="#fff1d0" opacity={0.5} />
    </g>
  );
}

/** たれ壺（手前側）：首から下の胴。串の沈んだ部分を隠す */
function PotFront() {
  return (
    <g transform="translate(507 350) scale(0.72) translate(-507 -300)">
      <path
        d="M433,300 C433,312 440,318 446,326 C400,350 372,392 374,440 C376,492 412,530 452,540 L562,540 C602,530 638,492 640,440 C642,392 614,350 568,326 C574,318 581,312 581,300 C560,312 454,312 433,300 Z"
        fill="url(#potGlaze)"
        stroke={GOLD}
        strokeWidth={1.6}
      />
      {/* 釉薬の流れ */}
      <path d="M446,326 C470,336 544,336 568,326" fill="none" stroke={GOLD} strokeOpacity={0.5} />
      <path d="M392,400 C420,410 440,404 452,420 C470,440 500,430 520,444 C540,458 580,440 620,452" fill="none" stroke="#a86b43" strokeOpacity={0.45} strokeWidth={1.2} />
      <path d="M400,380 C396,420 400,470 420,500" fill="none" stroke="#fff1d0" strokeOpacity={0.18} strokeWidth={6} strokeLinecap="round" />
      {/* 和紙のラベル */}
      <rect x="490" y="366" width="34" height="74" fill="#efe6cf" fillOpacity={0.9} stroke={GOLD} strokeWidth={0.8} />
      <text x="507" y="390" textAnchor="middle" fontSize="20" fill="#2a1306" style={{ fontFamily: "var(--font-yuji), serif" }}>
        秘
      </text>
      <text x="507" y="422" textAnchor="middle" fontSize="20" fill="#2a1306" style={{ fontFamily: "var(--font-yuji), serif" }}>
        伝
      </text>
      {/* 壺の影 */}
      <ellipse cx="507" cy="546" rx="150" ry="10" fill="#000" opacity={0.6} filter="url(#blur6)" />
    </g>
  );
}

/** 引き上げた串から、たれがしたたる */
function TareDrips({ animate }: { animate: boolean }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <motion.ellipse
          key={i}
          cx={507 + (i - 1) * 6}
          cy={350}
          rx={3}
          ry={5}
          fill="#6e2c0c"
          stroke="#c27a3a"
          strokeWidth={0.6}
          animate={animate ? { cy: [342, 382], opacity: [0, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.25, ease: "easeIn" }}
        />
      ))}
    </g>
  );
}

/** 器：金縁の長皿（青海波の文様） */
function Plate({ showLemon }: { showLemon: boolean }) {
  const waves: string[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 14; col++) {
      const cx = 200 + col * 46 + (row % 2) * 23;
      const cy = 400 + row * 14;
      waves.push(`M${cx - 20},${cy} A20,20 0 0 1 ${cx + 20},${cy}`);
    }
  }
  return (
    <g>
      <ellipse cx="500" cy="388" rx="400" ry="92" fill="#0f0c0a" stroke={GOLD} strokeOpacity={0.55} strokeWidth={1.6} />
      <ellipse cx="500" cy="382" rx="360" ry="72" fill="#16120f" stroke={GOLD} strokeOpacity={0.3} strokeWidth={1} />
      <g opacity={0.14} stroke={GOLD} fill="none" strokeWidth={1}>
        {waves.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {/* 器の影 */}
      <ellipse cx="500" cy="486" rx="360" ry="14" fill="#000" opacity={0.6} filter="url(#blur6)" />
      {/* 添え物 */}
      {showLemon ? (
        <g transform="translate(790 380)">
          <path d="M-34,0 A34,34 0 0 1 34,0 Z" fill="#f2df7a" fillOpacity={0.75} stroke={GOLD} strokeWidth={1.4} />
          <path d="M-28,0 A28,28 0 0 1 28,0" fill="none" stroke="#fff6c8" strokeOpacity={0.6} />
          {[-60, -30, 0, 30, 60].map((a) => (
            <path key={a} d={`M0,0 L${Math.sin((a * Math.PI) / 180) * 26},${-Math.cos((a * Math.PI) / 180) * 26}`} stroke="#d9c24f" strokeOpacity={0.7} />
          ))}
        </g>
      ) : (
        <g transform="translate(800 382)" opacity={0.85}>
          {/* 山椒 */}
          <ellipse cx="0" cy="0" rx="22" ry="9" fill="none" stroke={GOLD} strokeWidth={1.2} />
          {[[-8, -1], [-2, 2], [5, -2], [10, 1], [0, -4], [-12, 2]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.8} fill="#7d8a3a" />
          ))}
        </g>
      )}
      <Counter />
    </g>
  );
}

function Steam({ animate }: { animate: boolean }) {
  return (
    <g>
      {[380, 480, 580].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x},300 C${x - 14},270 ${x + 14},250 ${x},220 C${x - 12},196 ${x + 10},180 ${x},160`}
          fill="none"
          stroke="#f3ede2"
          strokeWidth={2}
          strokeLinecap="round"
          animate={animate ? { opacity: [0, 0.45, 0], y: [10, -20] } : { opacity: 0.3 }}
          transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
        />
      ))}
    </g>
  );
}

/* ───────────── 具材 ───────────── */

type Layers = {
  grilled: MotionValue<number>;
  tare: MotionValue<number>;
  shio: MotionValue<number>;
  chosen: Season;
};

/** 具材一つ：串先の上から降りてきて、串に沿って奥へ“トン”と収まる。その後、焼き色・たれ・塩が重なる */
function Piece({
  index,
  kind,
  slotX,
  progress,
  ...layers
}: {
  index: number;
  kind: "momo" | "negi";
  slotX: number;
  progress: MotionValue<number>;
} & Layers) {
  const [a0, b0] = T.piercing;
  const w = (b0 - a0) / PIECES.length;
  const a = a0 + w * index;
  const b = a + w;

  const x = useTransform(progress, [a, a + w * 0.35, a + w * 0.8, a + w * 0.9, b], [TIP_X, TIP_X, slotX - 8, slotX + 2, slotX], {
    ease: easeOut,
  });
  const y = useTransform(progress, [a, a + w * 0.35], [AXIS_Y - 120, AXIS_Y], { ease: easeOut });
  const opacity = useTransform(progress, [a, a + w * 0.15], [0, 1]);
  const draw = useTransform(progress, [a, a + w * 0.3], [0, 1]);
  const fill = useTransform(progress, [a + w * 0.2, a + w * 0.5], [0, 0.72]);
  const rotate = useTransform(progress, [a, a + w * 0.35], [kind === "momo" ? -14 : 10, 0]);
  const flash = useTransform(progress, [a + w * 0.85, a + w * 0.92, b + w * 0.4], [0, 0.9, 0]);

  return (
    <motion.g style={{ x, y, opacity, rotate }}>
      <motion.circle r={kind === "momo" ? 72 : 52} fill="none" stroke={GOLD} strokeWidth={1} style={{ opacity: flash }} />
      {kind === "momo" ? <Momo draw={draw} fill={fill} {...layers} /> : <Negi draw={draw} fill={fill} {...layers} />}
    </motion.g>
  );
}

const MOMO_D =
  "M-56,-14 C-62,-34 -44,-46 -22,-42 C-12,-50 8,-48 16,-42 C34,-50 58,-36 56,-16 C64,-4 60,14 52,22 C50,38 30,46 12,40 C-4,48 -26,46 -36,36 C-54,36 -62,18 -56,4 C-62,-4 -60,-10 -56,-14 Z";
const NEGI_D =
  "M-26,-34 L26,-34 C34,-34 36,-18 36,0 C36,18 34,34 26,34 L-26,34 C-34,34 -36,18 -36,0 C-36,-18 -34,-34 -26,-34 Z";

function Momo({ draw, fill, grilled, tare, shio, chosen }: { draw: MotionValue<number>; fill: MotionValue<number> } & Layers) {
  const grilledOpacity = useTransform(grilled, [0, 1], [0, 0.85]);
  const marks = useTransform(grilled, [0.4, 1], [0, 0.8]);
  const tareOpacity = useTransform(tare, [0, 1], [0, 0.85]);
  const shine = useTransform(tare, [0.5, 1], [0, 0.9]);
  const isTare = chosen === "tare";
  const zero = useMotionValue(0);
  return (
    <g filter="url(#glow)">
      <motion.path d={MOMO_D} fill="url(#momoFill)" stroke={GOLD} strokeWidth={1.6} style={{ pathLength: draw, fillOpacity: fill }} />
      <motion.path d={MOMO_D} fill="url(#grilledFill)" style={{ opacity: grilledOpacity }} />
      <motion.path d={MOMO_D} fill="url(#tareFill)" style={{ opacity: isTare ? tareOpacity : zero }} />
      {/* 焼き目 */}
      <motion.path d="M-40,-22 L-28,-30 M-14,-26 L-2,-34 M12,-24 L24,-32 M-34,8 L-22,0 M2,10 L14,2 M28,4 L40,-4" stroke="#3a1a08" strokeWidth={3} strokeLinecap="round" style={{ opacity: marks }} />
      {/* 皮と繊維の線 */}
      <motion.path d="M-40,-30 C-15,-40 15,-40 40,-30" fill="none" stroke="#fff4d8" strokeOpacity={0.55} strokeWidth={1.2} style={{ pathLength: draw }} />
      <motion.path d="M-36,18 C-10,26 18,24 40,12" fill="none" stroke="#8a4a3c" strokeOpacity={0.6} strokeWidth={1} style={{ pathLength: draw }} />
      <motion.path d="M-46,-4 C-40,4 -38,10 -42,18 M44,-6 C40,2 40,10 46,16" fill="none" stroke="#8a4a3c" strokeOpacity={0.45} strokeWidth={1} style={{ pathLength: draw }} />
      <motion.path d="M-20,-8 C-6,-2 10,-4 22,-10" fill="none" stroke="#8a4a3c" strokeOpacity={0.4} strokeWidth={1} style={{ pathLength: draw }} />
      {/* たれの照り */}
      <motion.path d="M-34,-30 C-18,-38 4,-38 22,-34" fill="none" stroke="#fff1d0" strokeWidth={3} strokeLinecap="round" style={{ opacity: isTare ? shine : zero }} />
      <Salt shio={isTare ? null : shio} spread={46} />
    </g>
  );
}

function Negi({ draw, fill, grilled, tare, shio, chosen }: { draw: MotionValue<number>; fill: MotionValue<number> } & Layers) {
  const grilledOpacity = useTransform(grilled, [0, 1], [0, 0.45]);
  const charOpacity = useTransform(grilled, [0.5, 1], [0, 0.75]);
  const tareOpacity = useTransform(tare, [0, 1], [0, 0.55]);
  const isTare = chosen === "tare";
  const zero = useMotionValue(0);
  return (
    <g filter="url(#glow)">
      <motion.path d={NEGI_D} fill="url(#negiFill)" stroke={GOLD} strokeWidth={1.6} style={{ pathLength: draw, fillOpacity: fill }} />
      <motion.path d={NEGI_D} fill="#b8863a" style={{ opacity: grilledOpacity }} />
      <motion.path d={NEGI_D} fill="url(#tareFill)" style={{ opacity: isTare ? tareOpacity : zero }} />
      {/* 焦げ目 */}
      <motion.path d="M-20,-30 L-14,-22 M4,-32 L10,-24 M-12,22 L-6,30 M14,20 L20,28" stroke="#2a1405" strokeWidth={4} strokeLinecap="round" style={{ opacity: charOpacity }} />
      <motion.ellipse cx={28} cy={0} rx={8} ry={34} fill="none" stroke={GOLD} strokeWidth={1.1} style={{ pathLength: draw }} />
      <motion.ellipse cx={28} cy={0} rx={5} ry={22} fill="none" stroke="#9aa86a" strokeWidth={1} style={{ pathLength: draw }} />
      <motion.ellipse cx={28} cy={0} rx={2.5} ry={10} fill="none" stroke="#9aa86a" strokeWidth={1} style={{ pathLength: draw }} />
      <motion.path d="M-24,-26 L-24,26 M-8,-30 L-8,30 M8,-30 L8,30" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1} style={{ pathLength: draw }} />
      <Salt shio={isTare ? null : shio} spread={26} />
    </g>
  );
}

/** 具材の上に残る塩粒 */
function Salt({ shio, spread }: { shio: MotionValue<number> | null; spread: number }) {
  if (!shio) return null;
  const dots = Array.from({ length: 12 }, (_, i) => ({
    x: (((i * 53) % 100) / 100 - 0.5) * spread * 1.6,
    y: -30 + ((i * 29) % 40),
  }));
  return (
    <motion.g style={{ opacity: shio }}>
      {dots.map((d, i) => (
        <rect key={i} x={d.x} y={d.y} width={3.4} height={3.4} fill="#ffffff" transform={`rotate(${i * 20} ${d.x} ${d.y})`} />
      ))}
    </motion.g>
  );
}

/* ───────────── UI ───────────── */

function SeasonChoice({
  season,
  onChoose,
  active,
}: {
  season: Season | null;
  onChoose: (s: Season) => void;
  active: boolean;
}) {
  return (
    <div className={`mt-6 flex justify-center gap-4 ${active ? "pointer-events-auto" : "pointer-events-none"}`}>
      {(["tare", "shio"] as Season[]).map((s) => {
        const on = season === s;
        return (
          <button
            key={s}
            type="button"
            onClick={() => onChoose(s)}
            aria-pressed={on}
            className={`w-[120px] rounded-full border py-3 font-serif text-[16px] tracking-[0.3em] transition-all duration-500 ${
              on
                ? "border-transparent bg-gradient-to-b from-[#e6d29b] to-[#b8984f] text-[#1a140b] shadow-[0_8px_30px_rgba(216,194,137,0.35)]"
                : "border-kinpakuSoft/50 bg-black/50 text-kinpakuSoft hover:bg-kinpakuSoft/15"
            }`}
          >
            {SEASON_LABEL[s]}
          </button>
        );
      })}
    </div>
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
    <motion.div className="pointer-events-none absolute inset-x-0 bottom-[19%] md:bottom-[5%] z-20 px-6 text-center" style={{ opacity }}>
      <p className="font-serif text-[13px] tracking-[0.4em] text-kinpakuSoft/70">{no}</p>
      <AnimatePresence mode="wait">
        <motion.p
          key={title}
          className="mt-1 font-display text-[40px] md:text-[52px] leading-none text-kinpakuSoft"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4 }}
        >
          {title}
        </motion.p>
      </AnimatePresence>
      <p className="mt-4 font-serif text-[15px] md:text-[18px] tracking-[0.18em] text-warmwhite/85" aria-live="polite">
        {text}
      </p>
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

function StepIndicator({ phase }: { phase: number }) {
  return (
    <nav aria-label="工程" className="absolute left-4 md:left-10 top-1/2 z-20 -translate-y-1/2 hidden sm:flex flex-col gap-5">
      {STEPS.map((s, i) => {
        const current = phase === i;
        const done = phase > i;
        return (
          <div key={s} className="flex items-center gap-3 transition-opacity duration-500" style={{ opacity: current ? 1 : done ? 0.55 : 0.2 }}>
            <span
              className="block h-2 w-2 rotate-45 border border-kinpakuSoft bg-kinpakuSoft/60 transition-transform duration-500"
              style={{ transform: `rotate(45deg) scale(${current ? 1 : 0.6})` }}
            />
            <span className="font-serif text-[13px] tracking-[0.25em] text-warmwhite">{s}</span>
          </div>
        );
      })}
    </nav>
  );
}
