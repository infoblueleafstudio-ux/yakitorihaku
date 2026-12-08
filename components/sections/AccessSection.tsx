import { MapPin, Phone, Clock, CalendarX } from "lucide-react";
import { site, fullAddress, telHref, mapUrl, mapEmbedUrl } from "@/lib/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ReserveButton } from "@/components/common/ReserveButton";

/** アクセス：迷わず来店できる情報＋地図＋行動ボタン */
export const AccessSection = () => {
  const rows: { label: string; value: string; icon?: React.ReactNode }[] = [
    { label: "店名", value: `${site.name}（${site.nameKana}）` },
    { label: "住所", value: fullAddress, icon: <MapPin size={15} strokeWidth={1.5} /> },
    ...(site.accessNote ? [{ label: "アクセス", value: site.accessNote }] : []),
    ...(site.tel ? [{ label: "電話", value: site.tel, icon: <Phone size={15} strokeWidth={1.5} /> }] : []),
    { label: "営業時間", value: site.hours, icon: <Clock size={15} strokeWidth={1.5} /> },
    { label: "定休日", value: site.closed, icon: <CalendarX size={15} strokeWidth={1.5} /> },
    ...(site.seats ? [{ label: "席数", value: site.seats }] : []),
    ...(site.smoking ? [{ label: "喫煙", value: site.smoking }] : []),
    ...(site.payment ? [{ label: "お支払い", value: site.payment }] : []),
  ];

  return (
    <section id="access" className="relative overflow-hidden py-20 md:py-36">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/access1.jpg')", filter: "brightness(0.35) blur(2px)" }}
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-onyx via-onyx/80 to-onyx" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading en="Access" title="店舗情報・アクセス" />

        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <div className="relative h-[300px] md:h-full md:min-h-[420px] overflow-hidden rounded-sm border border-kinpakuSoft/20">
              <iframe
                src={mapEmbedUrl}
                title={`${site.name}の地図`}
                className="absolute inset-0 h-full w-full"
                style={{ filter: "grayscale(0.6) invert(0.9) hue-rotate(180deg) contrast(0.9)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[88px_1fr] gap-4 py-4 text-[14px] leading-7">
                  <dt className="flex items-center gap-2 font-serif tracking-[0.15em] text-kinpakuSoft/80">{r.label}</dt>
                  <dd className="text-warmwhite/85">{r.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <ReserveButton className="sm:col-span-2" size="lg" />
              {telHref && (
                <a
                  href={telHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 text-[14px] tracking-[0.15em] text-warmwhite/85 transition hover:border-kinpakuSoft hover:text-kinpakuSoft"
                  data-cta="tel"
                >
                  <Phone size={16} strokeWidth={1.5} /> 電話で予約
                </a>
              )}
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 text-[14px] tracking-[0.15em] text-warmwhite/85 transition hover:border-kinpakuSoft hover:text-kinpakuSoft ${telHref ? "" : "sm:col-span-2"}`}
                data-cta="map"
              >
                <MapPin size={16} strokeWidth={1.5} /> Googleマップで開く
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
