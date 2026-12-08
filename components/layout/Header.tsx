"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { navItems, site, telHref, mapUrl, fullAddress } from "@/lib/site";
import { ReserveButton } from "@/components/common/ReserveButton";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // メニュー表示中は背面スクロールを止める
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-[100] transition-colors duration-500 ${
          isScrolled || isMenuOpen ? "bg-[#0a0a0a]/80 backdrop-blur-md border-b border-kinpakuSoft/10" : "bg-transparent"
        }`}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10 h-16 md:h-[72px]">
          {/* ロゴ（スクロール後に表示） */}
          <Link
            href="/"
            className={`font-display text-xl md:text-2xl tracking-[0.12em] text-kinpakuSoft transition-opacity duration-500 ${
              isScrolled || isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-label={`${site.name} トップへ`}
          >
            やきとり 箔
          </Link>

          {/* PC ナビ */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="メインメニュー">
            {navItems.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="font-serif text-[14px] tracking-[0.2em] text-warmwhite/80 hover:text-kinpakuSoft transition-colors"
              >
                {n.label}
              </Link>
            ))}
            <ReserveButton label="ご予約" className="!px-6 !py-2.5 !text-[13px]" />
          </nav>

          {/* SP：予約 + ハンバーガー */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href={site.reserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-kinpakuSoft/50 px-4 py-1.5 font-serif text-[13px] tracking-[0.15em] text-kinpakuSoft"
              data-cta="reserve"
            >
              ご予約
            </a>
            <button
              className="flex h-10 w-10 items-center justify-center text-kinpakuSoft"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} strokeWidth={1.4} /> : <Menu size={24} strokeWidth={1.4} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* SP メニューオーバーレイ */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[95] bg-[#0a0a0a]/95 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex h-full flex-col justify-between px-8 pt-24 pb-10">
              <nav aria-label="メインメニュー">
                <ul className="space-y-1">
                  {navItems.map((n, i) => (
                    <motion.li
                      key={n.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.5 }}
                    >
                      <Link
                        href={n.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-baseline justify-between border-b border-white/10 py-4"
                      >
                        <span className="font-serif text-xl tracking-[0.2em] text-warmwhite">{n.label}</span>
                        <span className="font-en text-xs tracking-[0.3em] uppercase text-kinpakuSoft/60">{n.en}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-5">
                <ReserveButton size="lg" className="w-full" />
                <div className="flex gap-3">
                  {telHref && (
                    <a
                      href={telHref}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm text-warmwhite/85"
                    >
                      <Phone size={16} strokeWidth={1.5} /> 電話する
                    </a>
                  )}
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm text-warmwhite/85"
                  >
                    <MapPin size={16} strokeWidth={1.5} /> 地図を見る
                  </a>
                </div>
                <p className="text-center text-xs leading-6 text-warmwhite/50">
                  {fullAddress}
                  <br />
                  {site.hours}／定休日 {site.closed}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
