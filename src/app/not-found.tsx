import Link from "next/link";
import { Wordmark } from "@/components/Brand";

export default function NotFound() {
  return (
    <div className="nf wrap">
      <Wordmark className="nf-logo" />
      <p className="eyebrow">404</p>
      <h1 className="h-xl">Сторінку не знайдено</h1>
      <p className="muted">Можливо, посилання змінилося. Загляньте в каталог — там уся колекція.</p>
      <div className="nf-ctas">
        <Link href="/catalog?c=new" className="btn btn-dark">
          Новинки
        </Link>
        <Link href="/catalog" className="btn btn-line">
          Каталог
        </Link>
      </div>
    </div>
  );
}
