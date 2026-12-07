import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToQuote } from "@/components/add-to-quote";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { ZoomImage } from "@/components/zoom-image";
import { categoryName, whatsappLink } from "@/lib/config";
import { getProductBySlug, getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || !product.active) notFound();

  const related = (await getProducts({ category: product.category })).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-6 text-sm text-stone-500">
        <Link href="/catalogo" className="hover:text-rose-800">Catálogo</Link>
        <span className="mx-2">/</span>
        <Link href={`/catalogo?categoria=${product.category}`} className="hover:text-rose-800">
          {categoryName(product.category)}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-700">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="animate-zoom-in md:sticky md:top-24 md:self-start">
          <ZoomImage src={product.image} alt={product.name} />
        </div>
        <div className="animate-fade-up delay-2 flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">{categoryName(product.category)}</p>
          <h1 className="font-display mt-2 text-4xl leading-tight text-rose-950 md:text-5xl">{product.name}</h1>

          <div className="animate-fade-up delay-3 mt-5 inline-flex w-fit items-center gap-2 rounded-2xl bg-amber-50 px-4 py-3 ring-1 ring-amber-200">
            <span className="text-2xl">🏷️</span>
            <div>
              <p className="text-sm font-bold text-amber-900">Precio a cotizar</p>
              <p className="text-xs text-amber-800/80">Varía según tamaño, temporada y personalización</p>
            </div>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-stone-600">{product.description}</p>
          {product.details && (
            <ul className="mt-5 space-y-2 text-sm text-stone-600">
              {product.details.split("·").map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-rose-600">✿</span>
                  {d.trim()}
                </li>
              ))}
            </ul>
          )}

          <AddToQuote product={{ id: product.id, slug: product.slug, name: product.name, image: product.image }} />

          <a
            href={whatsappLink(`¡Hola Anavia Flores! Me interesa cotizar: ${product.name}`)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600/30 px-6 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            💬 Preguntar por WhatsApp
          </a>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs text-stone-500">
            <div className="rounded-2xl bg-white p-3 ring-1 ring-rose-100 transition duration-300 hover:-translate-y-1 hover:shadow-md">🌹<br />Flores frescas</div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-rose-100 transition duration-300 hover:-translate-y-1 hover:shadow-md">🚚<br />Entrega a domicilio</div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-rose-100 transition duration-300 hover:-translate-y-1 hover:shadow-md">💌<br />Tarjeta incluida</div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <Reveal>
            <h2 className="font-display mb-6 text-3xl text-rose-950">También te puede gustar</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
