"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

/**
 * Concept：店の想い ＋ 三つのこだわり
 * 来店前の不安（どんな店？何がいいの？）に答え、「行く理由」をつくる
 */
const points = [
  {
    no: "壱",
    kanji: "炭",
    title: "備長炭の、静かな炎",
    body: "火力が強く、煙の少ない備長炭。遠赤外線で表面は香ばしく、中はふっくらと。鶏の旨みを芯まで閉じ込めます。",
    img: "/images/haku.webp",
    alt: "備長炭の上で焼かれる串",
  },
  {
    no: "弐",
    kanji: "串",
    title: "部位ごとに、火入れを変える",
    body: "もも、せせり、ささみ、砂肝。部位によって脂も繊維も違うから、炭との距離と時間を一本ずつ見極めます。",
    img: "/images/osusume1.jpg",
    alt: "焼き上がった串の盛り合わせ",
  },
  {
    no: "参",
    kanji: "間",
    title: "カウンター越しの、職人の手仕事",
    body: "炭のはぜる音、立ちのぼる香り。焼き台を望むカウンターで、焼き上がりの瞬間をいちばん近くで。",
    img: "/images/mise5.jpg",
    alt: "焼き台を望むカウンター席",
  },
];

export const ConceptSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leafY1 = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);
  const leafY2 = useTransform(scrollYProgress, [0, 1], ["30%", "-10%"]);

  return (
    <section ref={ref} id="concept" className="relative overflow-hidden bg-[#0c0a08] py-20 md:py-40">
      {/* 背景：金箔テクスチャ＋舞う金箔 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-soft-light"
        style={{ backgroundImage: "url('/images/kin.webp')", backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh]"
        style={{ background: "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(216,194,137,0.16), transparent 70%)" }}
      />
      <motion.div aria-hidden className="pointer-events-none absolute -left-20 top-0 w-[70vw] max-w-[700px] opacity-50" style={{ y: leafY1 }}>
        <Image src="/images/leaf5.webp" alt="" width={700} height={700} />
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none absolute -right-24 top-[35%] w-[60vw] max-w-[600px] opacity-35" style={{ y: leafY2 }}>
        <Image src="/images/leaf6.webp" alt="" width={700} height={700} />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* 想い */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading en="Concept" title="やきとり 箔の想い" />
          <Reveal delay={0.15}>
            <div className="mt-12 space-y-7 font-serif text-[16px] md:text-[18px] leading-[2.3] tracking-[0.12em] text-warmwhite/90">
              <p>
                炭の音、香り、そして静けさ。
                <br />
                一本の串に宿るのは、
                <br className="md:hidden" />
                素材と向き合う職人の時間。
              </p>
              <p>
                丁寧に、誠実に、そして美しく。
                <br />
                川越の夜に灯る、
                <br className="md:hidden" />
                柔らかな炎の中で。
                <br />
                特別なひとときをお過ごしください。
              </p>
            </div>
          </Reveal>
        </div>

        {/* 三つのこだわり */}
        <div className="mt-24 md:mt-36 space-y-20 md:space-y-32">
          {points.map((p, i) => (
            <div
              key={p.kanji}
              className={`grid items-center gap-8 md:gap-16 md:grid-cols-2 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <Reveal>
                <div className="relative">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
                    <Image
                      src={p.img}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform [transition-duration:2000ms] hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <span
                    aria-hidden
                    className={`absolute -top-10 md:-top-14 ${i % 2 === 1 ? "-right-2 md:-right-6" : "-left-2 md:-left-6"} font-display text-[96px] md:text-[140px] leading-none text-kinpakuSoft/20`}
                  >
                    {p.kanji}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="font-en text-sm tracking-[0.4em] text-kinpakuSoft/70">
                  其の{p.no}
                </p>
                <h3 className="mt-3 font-serif text-[22px] md:text-[28px] leading-relaxed tracking-[0.12em] text-kinpakuSoft">
                  {p.title}
                </h3>
                <div className="gold-rule mt-5 w-16 !bg-gradient-to-r from-kinpakuSoft/70 to-transparent" />
                <p className="mt-6 text-[14px] md:text-[15px] leading-[2.1] tracking-[0.06em] text-warmwhite/75">{p.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
