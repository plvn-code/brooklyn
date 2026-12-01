import type { Metadata } from "next";
import Link from "next/link";
import { CatalogTools } from "./CatalogTools";
import { ProductCard } from "@/components/ProductCard";
import { brandsIn, categories, findCategory, isSale, PRODUCTS, query, scope, sizesIn, toCard, type Query } from "@/lib/catalog";
import { plural } from "@/lib/format";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

function titleFor(q: Query) {
  if (q.q) return `Пошук: ${q.q}`;
  if (q.c === "new") return "Новинки";
  if (q.c === "sale") return "Sale";
  if (q.c === "looks") return "Образи";
  if (q.c) return findCategory(q.c)?.name ?? "Каталог";
  return "Каталог";
}

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  return { title: titleFor({ c: one(sp.c), q: one(sp.q) }) };
}

export default async function CatalogPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q: Query = { c: one(sp.c), size: one(sp.size), brand: one(sp.brand), sort: one(sp.sort), q: one(sp.q)?.slice(0, 60) };
  const list = query(q);
  const base = scope(q);

  const href = (patch: Partial<Query>) => {
    const next: Query = { ...q, size: undefined, brand: undefined, q: undefined, ...patch };
    const p = new URLSearchParams();
    (Object.keys(next) as (keyof Query)[]).forEach((k) => next[k] && p.set(k, next[k]!));
    const s = p.toString();
    return `/catalog${s ? `?${s}` : ""}`;
  };

  const hasSale = PRODUCTS.filter(isSale).length > 1;
  const chips = [
    { id: "", name: "Усе" },
    { id: "new", name: "Новинки" },
    { id: "looks", name: "Образи" },
    ...categories().map((c) => ({ id: c.id as string, name: c.short ?? c.name })),
    ...(hasSale ? [{ id: "sale", name: "Sale" }] : []),
  ];

  return (
    <div className="catalog">
      <header className="cat-head wrap">
        <p className="eyebrow">Brooklyn · жіночий одяг</p>
        <h1 className="h-xl">{titleFor(q)}</h1>
        <p className="cat-count">
          {list.length} {plural(list.length, "модель", "моделі", "моделей")}
        </p>
      </header>

      <div className="cat-bar">
        <nav className="chips wrap" aria-label="Категорії">
          {chips.map((c) => {
            const on = (q.c ?? "") === c.id;
            return (
              <Link key={c.id || "all"} href={href({ c: c.id || undefined, sort: q.sort })} className={`chip${on ? " is-on" : ""}${c.id === "sale" ? " is-sale" : ""}`} aria-current={on ? "page" : undefined}>
                {c.name}
              </Link>
            );
          })}
        </nav>
        <CatalogTools q={q} sizes={sizesIn(base)} brands={brandsIn(base)} />
      </div>

      <div className="wrap">
        {list.length === 0 ? (
          <div className="empty">
            <p className="h-s">Нічого не знайшли</p>
            <p className="muted">Спробуйте інший запит або скиньте фільтри. Шукаєте конкретну річ — надішліть нам скрін у Direct, підкажемо наявність.</p>
            <Link href="/catalog" className="btn btn-dark">
              Весь каталог
            </Link>
          </div>
        ) : (
          <div className="grid" data-grid>
            {list.map((p, i) => (
              <ProductCard key={p.slug} card={toCard(p)} priority={i < 4} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
