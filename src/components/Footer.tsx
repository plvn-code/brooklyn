import Link from "next/link";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Wordmark } from "./Brand";
import { IconClock, IconDirect, IconInstagram, IconPin } from "./Icons";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-cta wrap">
        <p className="eyebrow">Особиста консультація</p>
        <p className="ftr-cta-h">Підберемо розмір і образ</p>
        <p className="muted">Надішліть скрін речі або свої параметри — відповімо в Direct і забронюємо розмір.</p>
        <div className="ftr-cta-row">
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            <IconDirect /> Написати в Direct
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <IconInstagram /> @{site.instagram}
          </a>
        </div>
      </div>

      <div className="ftr-grid wrap">
        <nav className="ftr-col" aria-label="Каталог">
          <p className="ftr-h">Каталог</p>
          <Link href="/catalog?c=new">Новинки</Link>
          <Link href="/catalog?c=looks">Образи</Link>
          {categories().map((c) => (
            <Link key={c.id} href={`/catalog?c=${c.id}`}>
              {c.name}
            </Link>
          ))}
        </nav>
        <nav className="ftr-col" aria-label="Покупцям">
          <p className="ftr-h">Покупцям</p>
          <Link href="/info/how-to-order">Як замовити</Link>
          <Link href="/info/delivery">Доставка та оплата</Link>
          <Link href="/info/exchange">Обмін та повернення</Link>
          <Link href="/info/sizes">Розміри</Link>
          <Link href="/info/contacts">Контакти</Link>
          <Link href="/wishlist">Обране</Link>
        </nav>
        <div className="ftr-col">
          <p className="ftr-h">Шоурум</p>
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
            <IconPin /> {site.addressFull}
          </a>
          <span>
            <IconClock /> {site.hours}
            <br />
            {site.hoursSun}
          </span>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            <IconInstagram /> @{site.instagram}
          </a>
        </div>
      </div>

      <div className="ftr-end">
        <Wordmark className="ftr-logo" />
        <p className="ftr-sign">{site.tagline}</p>
        <p className="ftr-copy">© {new Date().getFullYear()} Brooklyn Shop · Івано-Франківськ</p>
      </div>
    </footer>
  );
}
