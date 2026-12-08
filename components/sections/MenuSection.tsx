"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { signatureSkewers } from "@/lib/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

/** おすすめの串：写真・ひとこと・価格で「食べたい」を引き出す */
export const MenuSection = () => (
  <section id="menu" className="relative overflow-hidden py-20 md:py-36">
    <div className="absolute inset-0 -z-0">
      <Image src="/images/mise1.jpg" alt="" fill sizes="100vw" className="object-cover opacity-[0.18] blur-[3px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-onyx via-onyx/70 to-onyx" />
    </div>

    <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
      <SectionHeading en="Signature" title="おすすめの串" lead="まずはこの一本から。箔の定番をご紹介します。" />

      <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
        {signatureSkewers.map((item, i) => (
          <motion.article
            key={item.name}
            className="group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.1 }}
          >
            <div className="relative aspect-square overflow-hidden rounded-sm shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
              <Image
                src={item.img}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform [transition-duration:1400ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-kinpakuSoft/0 transition duration-700 group-hover:ring-kinpakuSoft/40" />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-2">
              <h3 className="font-serif text-[17px] md:text-[21px] tracking-[0.12em] text-kinpakuSoft">{item.name}</h3>
              <p className="shrink-0 font-serif text-[14px] md:text-[16px] text-warmwhite/80">
                {item.price}
                <span className="text-[11px]">円</span>
              </p>
            </div>
            <p className="mt-1 text-[12px] md:text-[13px] leading-6 text-warmwhite/60">{item.desc}</p>
          </motion.article>
        ))}
      </div>

      <Reveal className="mt-16 text-center">
        <a
          href="/menu"
          className="inline-flex items-center gap-3 rounded-full border border-kinpakuSoft/60 bg-black/40 px-9 py-3.5 font-serif text-[14px] tracking-[0.25em] text-kinpakuSoft backdrop-blur-md transition hover:border-kinpakuSoft hover:bg-kinpakuSoft/15"
        >
          お品書きを見る <span aria-hidden>→</span>
        </a>
        <p className="mt-4 text-[12px] text-warmwhite/45">※価格は税込です。仕入れにより内容が変わる場合がございます。</p>
      </Reveal>
    </div>
  </section>
);
