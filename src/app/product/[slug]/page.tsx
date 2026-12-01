import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "./ProductView";
import { Rail } from "@/components/Rail";
import { PRODUCTS, findCategory, fromPrice, getProduct, img, related, toCard } from "@/lib/catalog";
import { money } from "@/lib/format";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const price = fromPrice(p);
  const title = [p.brand, p.name].filter(Boolean).join(" · ");
  return {
    title,
    description: [price ? `${money(price)}.` : "", p.lead].join(" ").trim().slice(0, 300),
    openGraph: { title: `${title} — Brooklyn`, images: [img(p.photos[0])] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const rel = related(p).map(toCard);
  const crumbs = [
    { href: "/catalog", label: "Каталог" },
    { href: `/catalog?c=${p.cat}`, label: findCategory(p.cat)?.name ?? "" },
  ];

  return (
    <>
      <ProductView key={p.slug} product={p} crumbs={crumbs} />
      <section className="sec" aria-labelledby="rel-h">
        <header className="lux-head wrap">
          <p className="eyebrow">Доповніть образ</p>
          <h2 id="rel-h" className="h-l">
            Вам також сподобається
          </h2>
        </header>
        <Rail cards={rel} label="Схожі моделі" />
      </section>
    </>
  );
}
