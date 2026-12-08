import { Reveal } from "./Reveal";

/** セクション見出し：英字ラベル＋明朝見出し＋金罫線 */
export function SectionHeading({
  en,
  title,
  lead,
  align = "center",
}: {
  en: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <Reveal className={center ? "text-center" : "text-left"}>
      <p className="font-en text-[13px] md:text-sm tracking-[0.45em] uppercase text-kinpakuSoft/70">{en}</p>
      <h2 className="mt-3 font-serif text-[28px] leading-snug md:text-[40px] tracking-[0.12em] text-gold-gradient">
        {title}
      </h2>
      <div className={`gold-rule mt-6 w-24 ${center ? "mx-auto" : ""}`} />
      {lead && (
        <p className={`mt-6 text-[14px] md:text-[15px] leading-[2.1] text-warmwhite/75 ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
