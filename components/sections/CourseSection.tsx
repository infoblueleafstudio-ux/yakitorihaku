import Image from "next/image";
import { courses } from "@/lib/site";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ReserveButton } from "@/components/common/ReserveButton";

/** おまかせコース：価格を明示して来店のハードルを下げる */
export const CourseSection = () => (
  <section id="course" className="relative overflow-hidden bg-onyx py-20 md:py-36">
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,107,67,0.12),transparent_65%)]" />
    <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
      <SectionHeading
        en="Omakase Course"
        title="おまかせ串コース"
        lead={
          <>
            迷ったら、焼き手にお任せください。
            <br />
            その日の仕入れでいちばん美味しい部位を、
            <br className="md:hidden" />
            食べ進める順番まで考えてお出しします。
          </>
        }
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 md:gap-10">
        {courses.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.12}>
            <article
              className={`group relative h-full overflow-hidden rounded-sm border ${
                "featured" in c && c.featured ? "border-kinpakuSoft/50" : "border-white/10"
              } bg-[#12100e]`}
            >
              {"featured" in c && c.featured && (
                <span className="absolute right-4 top-4 z-10 rounded-full bg-kinpakuSoft px-3 py-1 font-serif text-[12px] tracking-[0.2em] text-[#1a140b]">
                  人気
                </span>
              )}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={c.img}
                  alt={`${c.name}の串`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform [transition-duration:1600ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12100e] via-transparent to-transparent" />
              </div>
              <div className="relative -mt-10 px-7 pb-8 md:px-9 md:pb-10">
                <p className="text-[12px] tracking-[0.25em] text-kinpakuSoft/70">{c.note}</p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                  <h3 className="font-serif text-[26px] md:text-[30px] tracking-[0.14em] text-warmwhite">{c.name}</h3>
                  <p className="font-serif text-kinpakuSoft">
                    <span className="text-[32px] md:text-[36px] tracking-wide">{c.price}</span>
                    <span className="ml-1 text-sm">円</span>
                    <span className="ml-1 text-[11px] text-warmwhite/50">（税込）</span>
                  </p>
                </div>
                <div className="gold-rule my-5 w-full opacity-40" />
                <p className="text-[14px] leading-[2] text-warmwhite/75">{c.desc}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 flex flex-col items-center gap-5 text-center">
        <p className="text-[13px] leading-7 text-warmwhite/55">
          単品でのご注文も承っております。ご予約時にコースをお選びいただくとスムーズです。
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <ReserveButton label="コースを予約する" size="lg" />
          <a href="/menu" className="font-serif text-[14px] tracking-[0.2em] text-warmwhite/75 underline decoration-kinpakuSoft/40 underline-offset-8 hover:text-kinpakuSoft">
            お品書きをすべて見る
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);
