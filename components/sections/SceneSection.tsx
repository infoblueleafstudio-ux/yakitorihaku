import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

/** 利用シーン：「自分のための店だ」と思ってもらう（検索ニーズ：川越 デート／接待 等にも対応） */
const scenes = [
  {
    tag: "Date",
    title: "記念日・デートに",
    body: "やわらかな灯りのカウンターで、並んで焼き上がりを待つ時間も特別に。",
    img: "/images/mise2.jpg",
  },
  {
    tag: "Business",
    title: "接待・会食に",
    body: "落ち着いたテーブル席で、会話を妨げない静かなひとときを。",
    img: "/images/mise3.jpg",
  },
  {
    tag: "Solo",
    title: "おひとりさまにも",
    body: "仕事帰りに一杯と数本。焼き台を眺めながら、自分だけの時間を。",
    img: "/images/misae4.jpg",
  },
];

export const SceneSection = () => (
  <section id="scene" className="relative bg-[#0c0a08] py-20 md:py-36">
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      <SectionHeading en="Scene" title="こんなひとときに" />
      <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
        {scenes.map((s, i) => (
          <Reveal key={s.tag} delay={i * 0.12}>
            <article className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src={s.img}
                alt={s.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform [transition-duration:1800ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-en text-sm tracking-[0.4em] uppercase text-kinpakuSoft/80">{s.tag}</p>
                <h3 className="mt-2 font-serif text-[22px] tracking-[0.15em] text-warmwhite">{s.title}</h3>
                <p className="mt-3 text-[13px] leading-[1.95] text-warmwhite/75">{s.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
