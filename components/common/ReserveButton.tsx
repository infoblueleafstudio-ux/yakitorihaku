import { site } from "@/lib/site";

type Props = {
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
  size?: "md" | "lg";
};

/** 予約ボタン（外部予約サイトへ） */
export function ReserveButton({ label = "Web予約はこちら", variant = "solid", size = "md", className = "" }: Props) {
  const base =
    "group inline-flex items-center justify-center gap-3 rounded-full font-serif tracking-[0.2em] transition-all duration-500 whitespace-nowrap";
  const sizes = size === "lg" ? "px-10 py-4 text-[15px] md:text-base" : "px-7 py-3 text-[14px]";
  const styles =
    variant === "solid"
      ? "bg-gradient-to-b from-[#e6d29b] to-[#b8984f] text-[#1a140b] shadow-[0_8px_30px_rgba(216,194,137,0.25)] hover:shadow-[0_10px_40px_rgba(216,194,137,0.45)] hover:brightness-110"
      : "border border-kinpakuSoft/60 text-kinpakuSoft bg-black/40 backdrop-blur-md hover:bg-kinpakuSoft/15 hover:border-kinpakuSoft";
  return (
    <a
      href={site.reserveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizes} ${styles} ${className}`}
      data-cta="reserve"
    >
      {label}
      <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
    </a>
  );
}
