import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { CATEGORIES, categoryName } from "@/lib/config";
import { getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; q?: string }>;
}) {
  const { categoria, q } = await searchParams;
  const products = await getProducts({ category: categoria || undefined, q: q?.trim() || undefined });

  const href = (cat?: string) => {
    const params = new URLSearchParams();
    if (cat) params.set("categoria", cat);
    if (q) params.set("q", q);
    const s = params.toString();
    return s ? `/catalogo?${s}` : "/catalogo";
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div key={categoria ?? "all"} className="animate-fade-up mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Catálogo</p>
        <h1 className="font-display text-4xl text-rose-950 md:text-5xl">
          {categoria ? categoryName(categoria) : "Todos nuestros arreglos"}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-stone-500">
          Todos los precios son <strong className="text-amber-700">a cotizar</strong>, ya que varían según temporada,
          tamaño y personalización. Agrega tus favoritos y te enviamos el precio.
        </p>
      </div>

      <form action="/catalogo" className="animate-fade-up delay-1 mx-auto mb-6 flex max-w-md gap-2">
        {categoria && <input type="hidden" name="categoria" value={categoria} />}
        <input name="q" defaultValue={q ?? ""} placeholder="Buscar rosas, girasoles, cajas..." className="input rounded-full" />
        <button className="btn-primary px-5 py-2.5">Buscar</button>
      </form>

      <div className="animate-fade-up delay-2 mb-10 flex flex-wrap justify-center gap-2">
        <Link
          href={href()}
          className={`rounded-full px-4 py-2 text-sm transition duration-300 hover:-translate-y-0.5 ${
            !categoria ? "bg-rose-900 text-white" : "bg-white text-stone-700 ring-1 ring-rose-100 hover:ring-rose-300"
          }`}
        >
          Todos
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={href(c.slug)}
            className={`rounded-full px-4 py-2 text-sm transition duration-300 hover:-translate-y-0.5 ${
              categoria === c.slug
                ? "bg-rose-900 text-white"
                : "bg-white text-stone-700 ring-1 ring-rose-100 hover:ring-rose-300"
            }`}
          >
            {c.emoji} {c.name}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center ring-1 ring-rose-100">
          <p className="text-4xl">🥀</p>
          <p className="mt-3 text-stone-600">No encontramos productos con esos filtros.</p>
          <Link href="/catalogo" className="mt-4 inline-block text-sm font-medium text-rose-800 underline">
            Ver todo el catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}

      <Reveal className="mt-14 rounded-3xl bg-gradient-to-br from-rose-100 via-rose-50 to-amber-50 p-8 text-center">
        <p className="font-display text-2xl text-rose-950">¿No encuentras lo que buscas?</p>
        <p className="mt-2 text-stone-600">
          Hacemos diseños personalizados. Agrega cualquier producto y describe tu idea en las notas.
        </p>
      </Reveal>
    </div>
  );
}
