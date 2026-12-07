import Link from "next/link";
import type { Product } from "@/db/schema";
import { categoryName } from "@/lib/config";
import { QuickAddButton } from "./quick-add-button";
import { Reveal } from "./reveal";
import { SmartImage } from "./smart-image";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Reveal delay={(index % 4) * 110} className="h-full">
      <div className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-rose-100 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-rose-900/10 hover:ring-rose-200">
        <Link href={`/producto/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
          <SmartImage
            src={product.image}
            alt={product.name}
            ratio={1.25}
            className="h-full w-full"
            imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
          {/* degradado + CTA */}
          <div className="absolute inset-0 bg-gradient-to-t from-rose-950/70 via-rose-950/0 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-6 whitespace-nowrap rounded-full bg-white/95 px-5 py-2 text-xs font-semibold text-rose-900 opacity-0 shadow-lg backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            Ver detalle →
          </span>
          <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-rose-900 shadow-sm backdrop-blur">
            {categoryName(product.category)}
          </span>
          {product.featured && (
            <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-rose-900/90 text-sm text-white shadow backdrop-blur transition duration-500 group-hover:rotate-[20deg]">
              ★
            </span>
          )}
        </Link>
        <div className="flex flex-1 flex-col p-4">
          <Link href={`/producto/${product.slug}`}>
            <h3 className="font-display text-lg leading-snug text-stone-900 transition-colors group-hover:text-rose-900">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 text-sm text-stone-500">{product.description}</p>
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
              A cotizar
            </span>
            <QuickAddButton product={{ id: product.id, slug: product.slug, name: product.name, image: product.image }} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
