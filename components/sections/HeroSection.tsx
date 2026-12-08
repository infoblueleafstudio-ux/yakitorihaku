"use client";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { site, courses } from "@/lib/site";
import { ReserveButton } from "@/components/common/ReserveButton";

/**
 * Hero：覗き穴の演出
 * - 最初から小さな覗き穴に動画が映る（真っ黒な画面で離脱させない）
 * - スクロールで覗き穴が開き、店の空気が全面に広がる
 * - 開き切ったところで「何の店か・いくらか・予約」が分かるメッセージを表示
 */
export const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  // 覗き穴：最初から少し開いている
  const radius = useTransform(scrollYProgress, [0, 0.3], reduceMotion ? [250, 250] : [16, 250]);
  const mask = useTransform(radius, (r) =>
    isMobile ? `ellipse(${r * 0.75}% ${r}% at 50% 52%)` : `ellipse(${r * 0.32}% ${r}% at 50% 52%)`
  );
  const videoScale = useTransform(scrollYProgress, [0, 0.3], [1.12, 1]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const outroOpacity = useTransform(scrollYProgress, [0.3, 0.42], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.3, 0.42], [24, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.06, 0.16], [1, 0]);
  const dim = useTransform(scrollYProgress, [0.26, 0.42], [0, 0.6]);

  return (
    <section ref={sectionRef} className="relative h-[260vh]" aria-label={`${site.name} ${site.area}`}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#0a0a0a]">
        {/* 背景動画 + 覗き穴マスク */}
        <motion.div className="absolute inset-0" style={{ clipPath: mask, WebkitClipPath: mask }}>
          <motion.video
            ref={videoRef}
            src="/videos/7878.mp4"
            poster="/images/hero-poster.jpg"
            muted
            playsInline
            loop
            autoPlay
            preload="auto"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-[50%_55%]"
            style={{ scale: videoScale }}
          />
          <motion.div className="absolute inset-0 bg-black" style={{ opacity: dim }} />
        </motion.div>

        {/* 覗き穴のふち：金の淡い光 */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: introOpacity,
            background: "radial-gradient(ellipse 30% 22% at 50% 52%, rgba(216,194,137,0.10), transparent 70%)",
          }}
        />

        {/* 店名 */}
        <motion.div className="absolute top-[11vh] md:top-[12vh] left-0 z-30 w-full text-center" style={{ opacity: titleOpacity }}>
          <motion.h1
            className="font-display text-[44px] md:text-[72px] tracking-[0.14em] text-kinpakuSoft"
            style={{ textShadow: "0 0 24px rgba(216,194,137,0.25)" }}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          >
            やきとり 箔
            <span className="sr-only">｜{site.area}の備長炭焼鳥</span>
          </motion.h1>
          <motion.p
            className="mt-2 font-en text-[13px] md:text-[15px] tracking-[0.5em] text-kinpakuSoft/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.5 }}
          >
            KAWAGOE · YAKITORI
          </motion.p>
        </motion.div>

        {/* キャッチコピー（覗き穴が狭いとき） */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[24vh] md:bottom-[20vh] z-20 flex flex-col items-center"
          style={{ opacity: introOpacity }}
        >
          <motion.p
            className="font-serif text-[19px] md:text-[28px] tracking-[0.3em] text-[#efe2b8]"
            style={{ textShadow: "0 0 18px rgba(0,0,0,0.9), 0 0 30px rgba(216,194,137,0.4)" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.8, ease: "easeOut" }}
          >
            {site.catch}
          </motion.p>
          <motion.p
            className="mt-3 font-en text-[13px] md:text-[16px] tracking-[0.22em] text-kinpakuSoft/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 1.2 }}
          >
            {site.catchEn}
          </motion.p>
        </motion.div>

        {/* 覗き穴が開いた後のメッセージ（店の概要＋予約） */}
        <motion.div
          className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
          style={{ opacity: outroOpacity, y: outroY }}
        >
          <p className="font-en text-xs tracking-[0.45em] text-kinpakuSoft/80">BINCHOTAN · OMAKASE</p>
          <p className="mt-5 font-serif text-[26px] md:text-[40px] leading-[1.7] tracking-[0.16em] text-warmwhite">
            備長炭で焼く、
            <br className="md:hidden" />
            一本の串に心を。
          </p>
          <p className="mt-5 text-[14px] md:text-[15px] leading-8 tracking-[0.12em] text-warmwhite/80">
            {site.area}・新富町の焼鳥専門店
            <br />
            おまかせ串コース <span className="font-serif text-kinpakuSoft text-lg">{courses[0].price}</span>円〜
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center gap-4">
            <ReserveButton size="lg" />
            <a
              href="/menu"
              className="font-serif text-[14px] tracking-[0.2em] text-warmwhite/80 underline decoration-kinpakuSoft/40 underline-offset-8 hover:text-kinpakuSoft"
            >
              お品書きを見る
            </a>
          </div>
        </motion.div>

        {/* SCROLL */}
        <motion.div
          className="absolute bottom-[9vh] left-1/2 z-40 -translate-x-1/2 text-center"
          style={{ opacity: scrollOpacity }}
        >
          <p className="font-en text-[11px] tracking-[0.4em] text-kinpakuSoft/80">SCROLL</p>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
            <ChevronDown size={20} strokeWidth={1.2} className="mx-auto mt-1 text-kinpakuSoft" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
