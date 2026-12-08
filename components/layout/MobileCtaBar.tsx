"use client";
import { useEffect, useState } from "react";
import { CalendarCheck, MapPin, Phone } from "lucide-react";
import { site, telHref, mapUrl } from "@/lib/site";

/** スマホ下部の固定CTA（予約・電話・地図）。ファーストビューを過ぎたら出現 */
export function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[11px] tracking-[0.15em]";

  return (
    <nav
      aria-label="予約・お問い合わせ"
      className={`md:hidden fixed inset-x-0 bottom-0 z-[90] pb-safe border-t border-kinpakuSoft/20 bg-[#0d0b09]/90 backdrop-blur-lg transition-transform duration-500 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex">
        {telHref && (
          <a href={telHref} className={`${item} text-warmwhite/85`} data-cta="tel">
            <Phone size={18} strokeWidth={1.5} />
            電話
          </a>
        )}
        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={`${item} text-warmwhite/85`} data-cta="map">
          <MapPin size={18} strokeWidth={1.5} />
          地図
        </a>
        <a
          href={site.reserveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} flex-[1.6] bg-gradient-to-b from-[#e6d29b] to-[#b8984f] text-[#1a140b] font-serif text-[13px]`}
          data-cta="reserve"
        >
          <CalendarCheck size={18} strokeWidth={1.5} />
          Web予約
        </a>
      </div>
    </nav>
  );
}
