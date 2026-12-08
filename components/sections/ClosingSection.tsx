"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Instagram } from "lucide-react";
import { site, fullAddress, navItems, telHref } from "@/lib/site";
import { ReserveButton } from "@/components/common/ReserveButton";

/** Closing：最後のひと押し（予約）＋フッター */
export default function ClosingSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.6], [0.2, 0.55]);

  return (
    <section ref={sectionRef} id="reservation" className="relative overflow-hidden bg-black">
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/kannbann.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          scale: bgScale,
          opacity: bgOpacity,
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 35%, transparent 75%)",
          maskImage: "radial-gradient(ellipse at center, #000 35%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-36 pb-28 md:pt-48 md:pb-36 text-center">
        <motion.p
          className="font-en text-sm tracking-[0.45em] text-kinpakuSoft/70"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          RESERVATION
        </motion.p>
        <motion.h2
          className="mt-5 font-serif text-[26px] md:text-[40px] leading-[1.8] tracking-[0.16em] text-gold-gradient"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          今宵、炭火の前で
          <br className="md:hidden" />
          お待ちしております。
        </motion.h2>
        <motion.p
          className="mt-6 text-[14px] md:text-[15px] leading-[2.1] text-warmwhite/75"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          お席に限りがございますので、ご予約がおすすめです。
          <br />
          Webからのご予約も承っております。
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <ReserveButton size="lg" />
          {telHref && (
            <a href={telHref} className="font-serif text-lg tracking-[0.2em] text-warmwhite/85 hover:text-kinpakuSoft">
              TEL {site.tel}
            </a>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/70 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr] md:px-10">
          <div>
            <p className="font-display text-3xl tracking-[0.14em] text-kinpakuSoft">やきとり 箔</p>
            <p className="mt-1 font-en text-xs tracking-[0.4em] text-kinpakuSoft/60">KAWAGOE · YAKITORI</p>
            <address className="mt-6 not-italic text-[13px] leading-7 text-warmwhite/65">
              {fullAddress}
              <br />
              営業時間 {site.hours}
              <br />
              定休日 {site.closed}
              {site.tel && (
                <>
                  <br />
                  TEL {site.tel}
                </>
              )}
            </address>
            {site.instagram && (
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-[13px] text-warmwhite/70 hover:text-kinpakuSoft"
              >
                <Instagram size={16} strokeWidth={1.5} /> Instagram
              </a>
            )}
          </div>
          <nav aria-label="フッターメニュー">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navItems.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="font-serif text-[14px] tracking-[0.15em] text-warmwhite/70 hover:text-kinpakuSoft">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="pb-28 md:pb-8 text-center text-[11px] tracking-wider text-warmwhite/35">
          © {new Date().getFullYear()} {site.nameEn} Kawagoe. All Rights Reserved.
          {site.isDemo && (
            <>
              <br />
              ※本サイトは提案用のデモです。掲載情報・予約リンクは仮のものです。
            </>
          )}
        </p>
      </footer>
    </section>
  );
}
