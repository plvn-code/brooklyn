import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { Reels } from "@/components/Reels";
import { IconArrow, IconDirect, IconPin } from "@/components/Icons";
import { edImg, findCategory, img, looks, newIn, toCard, type CatId } from "@/lib/catalog";
import { site } from "@/lib/site";

const TILES: { cat: CatId; title?: string }[] = [
  { cat: "outer", title: "Куртки та пальта" },
  { cat: "dresses" },
  { cat: "knit" },
  { cat: "suits" },
  { cat: "jackets", title: "Жакети" },
  { cat: "jeans" },
  { cat: "bottoms" },
  { cat: "corsets" },
];

const REELS = [
  { src: "/video/DgPh9A3IwYF.mp4", poster: "DgPh9A3IwYF_0", slug: "pukhovyk-z-kapiushonom", name: "Пуховик з капюшоном" },
  { src: "/video/Db5LFRbo_4l.mp4", poster: "Db5LFRbo_4l_f4", slug: "bomber-ekoshkira-asymetrychnyi", name: "Бомбер з екошкіри" },
  { src: "/video/DehmaA8oVIN.mp4", poster: "DehmaA8oVIN_f0", slug: "kostium-trykotazhnyi-shyroki-shtany", name: "Трикотажний костюм" },
  { src: "/video/Dc0IsGOoN1b.mp4", poster: "Dc0IsGOoN1b_0", slug: "kardygan-z-poiasom", name: "Кардиган з поясом" },
];

export default function Home() {
  const fresh = newIn().map(toCard);
  const sets = looks().slice(0, 12).map(toCard);

  return (
    <>
      <Hero />

      <section className="sec" aria-labelledby="new-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">Щойно в шоурумі</p>
          <h2 id="new-h" className="h-l">
            Новинки
          </h2>
          <Link href="/catalog?c=new" className="lux-link">
            Усі новинки
          </Link>
        </header>
        <Rail cards={fresh} label="Новинки" />
      </section>

      <section className="sec sec-tight" aria-labelledby="cat-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">Каталог</p>
          <h2 id="cat-h" className="h-l">
            Обрати категорію
          </h2>
        </header>
        <div className="tiles wrap">
          {TILES.map((t, i) => {
            const c = findCategory(t.cat)!;
            return (
              <Link key={t.cat} href={`/catalog?c=${t.cat}`} className="tile" data-reveal style={{ "--d": `${(i % 4) * 70}ms` } as React.CSSProperties}>
                <span className="tile-media">
                  <Image src={img(c.cover)} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" className="zoom-img" />
                </span>
                <span className="tile-name">{t.title ?? c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="edit" aria-labelledby="looks-h">
        <div className="edit-media">
          <div className="edit-shot">
            <Image src={edImg("Db5LFRbo_4l_f4")} alt="Бомбер з екошкіри та джинси" fill sizes="(max-width: 760px) 100vw, 34vw" className="zoom-img" />
          </div>
          <div className="edit-shot hide-s">
            <Image src={edImg("DbS63JYIebd_0")} alt="" fill sizes="25vw" className="zoom-img" />
          </div>
        </div>
        <div className="edit-copy" data-reveal>
          <p className="eyebrow">Образи від Brooklyn</p>
          <h2 id="looks-h" className="h-l">
            Повністю або по речах
          </h2>
          <p className="edit-lead">Ми збираємо образи щодня — у шоурумі та в Reels. Беріть образ цілком або лише ту річ, яка сподобалась: кожна має свою ціну.</p>
          <Link href="/catalog?c=looks" className="btn btn-line">
            Дивитись образи
          </Link>
        </div>
      </section>

      <section className="sec" aria-label="Образи">
        <Rail cards={sets} label="Образи" />
      </section>

      <section className="sec sec-soft" aria-labelledby="reels-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">@{site.instagram}</p>
          <h2 id="reels-h" className="h-l">
            Примірки в шоурумі
          </h2>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="lux-link">
            Більше в Instagram
          </a>
        </header>
        <Reels items={REELS} />
      </section>

      <section className="statement" aria-label="Про Brooklyn">
        <div className="wrap" data-reveal>
          <p className="eyebrow">Brooklyn Shop · Івано-Франківськ</p>
          <p className="statement-h">Те, що потрібно саме тобі</p>
          <p className="statement-row">
            <span>Надсилаємо щодня</span>
            <span>Накладний платіж</span>
            <span>Обмін та повернення</span>
            <span>−10% за позначку в сторіс</span>
          </p>
        </div>
      </section>

      <section className="shop" aria-labelledby="shop-h">
        <div className="shop-media">
          <Image src={edImg("DgTEc8low_m_0")} alt="Шоурум Brooklyn на Галицькій, 47" fill sizes="(max-width: 760px) 100vw, 50vw" className="zoom-img" />
        </div>
        <div className="shop-copy" data-reveal>
          <p className="eyebrow">Шоурум</p>
          <h2 id="shop-h" className="h-l">
            Чекаємо на примірку
          </h2>
          <dl className="shop-facts">
            <div>
              <dt>Адреса</dt>
              <dd>{site.addressFull}</dd>
            </div>
            <div>
              <dt>Графік</dt>
              <dd>
                {site.hours}
                <br />
                {site.hoursSun}
              </dd>
            </div>
            <div>
              <dt>Замовлення</dt>
              <dd>
                <a href={site.directUrl} target="_blank" rel="noopener noreferrer">
                  Direct @{site.instagram}
                </a>
              </dd>
            </div>
          </dl>
          <div className="shop-ctas">
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <IconPin /> Прокласти маршрут
            </a>
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <IconDirect /> Написати в Direct
            </a>
          </div>
          <Link href="/about" className="lux-link">
            Про шоурум <IconArrow />
          </Link>
        </div>
      </section>
    </>
  );
}
