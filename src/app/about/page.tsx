import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/Brand";
import { IconDirect, IconInstagram, IconPin } from "@/components/Icons";
import { edImg, img } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Шоурум в Івано-Франківську",
  description: "Brooklyn Shop — жіночий одяг, сукні, джинси, корсети. Шоурум в центрі Івано-Франківська, вул. Галицька, 47. Пн–Сб 10:00–19:00, Нд 10:00–18:00. Надсилаємо щодня, накладний платіж, обмін та повернення.",
};

const MOSAIC = ["DgQWGvXoHr6_0", "DehmaA8oVIN_f1", "DgN14IhIcBv_f1", "Dc0IsGOoN1b_0", "DcGR5VIog5C_f1", "DgPh9A3IwYF_0"];

/** Copy is assembled from the shop's own words (bio and captions). No invented history, founding year or headcount. */
export default function AboutPage() {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="about-hero-media">
          <Image src={edImg("DgPh9A3IwYF_0")} alt="" fill priority sizes="100vw" quality={85} className="about-img" />
        </div>
        <div className="about-hero-copy wrap">
          <h1 className="about-mast">
            <Wordmark />
          </h1>
          <p className="about-sub">Івано-Франківськ · вул. Галицька, 47</p>
        </div>
      </section>

      <section className="about-intro wrap" data-reveal>
        <p className="eyebrow">Brooklyn Shop</p>
        <p className="statement-h">Те, що потрібно саме тобі</p>
        <p className="about-text">
          Brooklyn — шоурум жіночого одягу в центрі Івано-Франківська. Сукні, джинси, корсети, костюми, трикотаж і верхній одяг — нові надходження щотижня, і кожну новинку ми показуємо на собі в Reels. Приходьте на примірку: допоможемо підібрати розмір і зібрати образ. Не з Франківська — надсилаємо щодня по всій Україні.
        </p>
      </section>

      <section className="about-mosaic wrap" aria-label="Образи Brooklyn">
        {MOSAIC.map((id, i) => (
          <div key={id} className="about-tile" data-reveal style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
            <Image src={img(id)} alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="zoom-img" />
          </div>
        ))}
      </section>

      <section className="about-visit wrap" data-reveal>
        <div className="about-col">
          <p className="eyebrow">Адреса</p>
          <p className="about-big">{site.addressFull}</p>
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="lux-link">
            <IconPin /> Відкрити на мапі
          </a>
        </div>
        <div className="about-col">
          <p className="eyebrow">Графік</p>
          <p className="about-big">
            {site.hours}
            <br />
            {site.hoursSun}
          </p>
        </div>
        <div className="about-col">
          <p className="eyebrow">Звʼязок</p>
          <p className="about-big">Direct @{site.instagram}</p>
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="lux-link">
            <IconDirect /> Написати нам
          </a>
        </div>
      </section>

      <section className="about-ctas wrap">
        <Link href="/catalog?c=new" className="btn btn-dark">
          Новинки
        </Link>
        <Link href="/catalog?c=looks" className="btn btn-line">
          Образи
        </Link>
        <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <IconInstagram /> Instagram
        </a>
      </section>
    </div>
  );
}
