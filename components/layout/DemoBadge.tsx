"use client";
import { useState } from "react";
import { X } from "lucide-react";

/** 提案用デモであることを示す小さな表示（site.isDemo が true のときだけ出る） */
export function DemoBadge() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed left-3 bottom-[76px] md:left-4 md:bottom-4 z-[110] flex items-center gap-1.5 whitespace-nowrap rounded-full border border-kinpakuSoft/30 bg-black/75 py-1 pl-3.5 pr-1.5 text-[10px] md:text-[11px] tracking-[0.12em] text-warmwhite/75 backdrop-blur-md">
      <span className="md:hidden">提案用デモ</span>
      <span className="hidden md:inline">提案用デモサイト（掲載情報・予約リンクは仮のものです）</span>
      <button onClick={() => setOpen(false)} aria-label="表示を閉じる" className="rounded-full p-1 text-warmwhite/60 hover:text-warmwhite">
        <X size={12} />
      </button>
    </div>
  );
}
