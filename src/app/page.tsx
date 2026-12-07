import Link from "next/link";
import { Petals } from "@/components/petals";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SmartImage } from "@/components/smart-image";
import { BUSINESS, CATEGORIES, whatsappLink } from "@/lib/config";
import { getFeaturedProducts, getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

const HERO = "https://images.pexels.com/photos/35592787/pexels-photo-35592787.jpeg";
const EVENTS = "https://images.pexels.com/photos/32476124/pexels-photo-32476124.jpeg";

const MARQUEE = ["Rosas de exportación", "Cajas de lujo", "Girasoles", "Tulipanes", "Bodas y XV años", "Entregas el mismo día", "Diseños a la medida"];

export default async function Home() {
  const [featured, all] = await Promise.all([getFeaturedProducts(), getProducts()]);
  const catImage = (slug: string) => all.find((p) => p.category === slug)?.image;
  const gallery = all.filter((p) => !p.featured).slice(0, 5);

  return (
    <div className="overflow-x-hidden">
      {/* ---------- Hero ---------- */}
      <section className="relative">
        <Petals />
        <div className="animate-blob absolute -left-32 top-10 h-96 w-96 bg-rose-200/40 blur-3xl" />
        <div className="animate-blob absolute -right-20 bottom-0 h-80 w-80 bg-amber-100/60 blur-3xl [animation-delay:-6s]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose-800 shadow-sm ring-1 ring-rose-100 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-600" />
              </span>
              Floristería en Guatemala
            </p>
            <h1 className="font-display text-5xl leading-[1.05] text-rose-950 md:text-7xl">
              <span className="animate-fade-up delay-1 block">Flores que dicen</span>
              <span className="animate-fade-up delay-2 block bg-gradient-to-r from-rose-700 via-rose-500 to-amber-600 bg-clip-text italic text-transparent">
                lo que sientes.
              </span>
            </h1>
            <p className="animate-fade-up delay-3 mt-6 max-w-md text-lg text-stone-600">
              Ramos, cajas de rosas, girasoles, tulipanes y decoración floral para eventos. Elige tus favoritos y
              recibe tu cotización personalizada.
            </p>
            <div className="animate-fade-up delay-4 mt-8 flex flex-wrap gap-3">
              <Link href="/catalogo" className="btn-primary">
                Ver catálogo <span className="transition group-hover:translate-x-1">→</span>
              </Link>
              <a
                href={whatsappLink("¡Hola Anavia Flores! Quiero cotizar un arreglo.")}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                💬 Cotizar por WhatsApp
              </a>
            </div>
            <div className="animate-fade-up delay-5 mt-10 flex gap-8 text-sm text-stone-500">
              {[
                ["100%", "Flores frescas"],
                ["Mismo día", "Entregas en la ciudad"],
                ["A medida", "Diseños personalizados"],
              ].map(([big, small]) => (
                <div key={big} className="group">
                  <p className="font-display text-2xl text-rose-950 transition group-hover:text-rose-600">{big}</p>
                  {small}
                </div>
              ))}
            </div>
          </div>

          <div className="animate-zoom-in delay-2 relative">
            {/* sello giratorio */}
            <div className="absolute -left-6 -top-6 z-10 hidden h-28 w-28 md:block">
              <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
                <defs>
                  <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <circle cx="50" cy="50" r="48" fill="#fff" />
                <text fontSize="10.5" letterSpacing="3" fill="#881337">
                  <textPath href="#circle">HECHO A MANO • CON AMOR • GT •</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center text-2xl">🌹</span>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-rose-900/25 ring-8 ring-white md:aspect-[5/6]">
              <div className="animate-ken-burns h-full w-full">
                <SmartImage src={HERO} alt="Floristería Anavia Flores" priority ratio={1.2} sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-rose-950/30 via-transparent to-transparent" />
            </div>

            <div className="animate-float absolute -bottom-6 -left-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur md:-left-10">
              <p className="text-xs uppercase tracking-widest text-stone-400">Síguenos</p>
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="font-semibold text-rose-900 hover:underline">
                {BUSINESS.instagramHandle}
              </a>
            </div>
            <div className="animate-float absolute -right-3 top-10 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur [animation-delay:-3s]">
              <p className="text-lg">⭐⭐⭐⭐⭐</p>
              <p className="text-xs text-stone-500">Clientes felices</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="relative -rotate-1 bg-rose-900 py-4 text-rose-50 shadow-lg">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-xl italic">
              {t} <span className="text-rose-300">✿</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Categorías ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <Reveal className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Explora</p>
            <h2 className="font-display text-3xl text-rose-950 md:text-5xl">Nuestras categorías</h2>
          </div>
          <Link href="/catalogo" className="hidden text-sm font-medium text-rose-800 hover:underline sm:block">
            Ver todo →
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <Link
                href={`/catalogo?categoria=${c.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-rose-900/20"
              >
                {catImage(c.slug) && (
                  <SmartImage
                    src={catImage(c.slug)!}
                    alt={c.name}
                    ratio={1.333}
                    sizes="(max-width: 640px) 50vw, 15vw"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-[1200ms] group-hover:scale-115"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-950/85 via-rose-950/10 to-transparent transition duration-500 group-hover:from-rose-900/90" />
                <div className="absolute bottom-3 left-3 right-3 text-white transition duration-500 group-hover:-translate-y-1">
                  <span className="inline-block text-2xl transition duration-500 group-hover:scale-125 group-hover:-rotate-12">{c.emoji}</span>
                  <p className="text-sm font-semibold leading-tight">{c.name}</p>
                  <span className="mt-1 block h-0.5 w-0 bg-white transition-all duration-500 group-hover:w-10" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Destacados ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <Reveal className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Los más pedidos</p>
          <h2 className="font-display text-3xl text-rose-950 md:text-5xl">Favoritos de nuestros clientes</h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Link href="/catalogo" className="btn-outline">
            Ver catálogo completo
          </Link>
        </Reveal>
      </section>

      {/* ---------- Cómo funciona ---------- */}
      <section className="mx-auto mt-16 max-w-6xl px-4">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-100 via-rose-50 to-amber-50 px-6 py-16 md:px-14">
          <div className="animate-blob absolute -right-20 -top-20 h-64 w-64 bg-rose-200/50 blur-2xl" />
          <div className="relative mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Así de fácil</p>
            <h2 className="font-display text-3xl text-rose-950 md:text-5xl">¿Cómo pedir tus flores?</h2>
          </div>
          <div className="relative grid gap-10 md:grid-cols-4">
            {[
              ["🌷", "Elige", "Explora el catálogo y agrega tus arreglos favoritos a tu cotización."],
              ["📝", "Personaliza", "Indica colores, cantidad, fecha de entrega y mensaje para la tarjeta."],
              ["💬", "Recibe tu precio", "Te enviamos la cotización según temporada y disponibilidad."],
              ["🚚", "Confirma y recibe", "Confirmas tu pedido y lo entregamos a domicilio o lo recoges."],
            ].map(([icon, title, text], i) => (
              <Reveal key={title} delay={i * 150} className="group text-center">
                <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full bg-white text-4xl shadow-md ring-4 ring-white/60 transition duration-500 group-hover:-translate-y-2 group-hover:rotate-12 group-hover:shadow-xl">
                  {icon}
                </div>
                <p className="text-xs font-semibold text-rose-700">Paso {i + 1}</p>
                <p className="font-display text-xl text-rose-950">{title}</p>
                <p className="mt-2 text-sm text-stone-600">{text}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------- Galería Instagram ---------- */}
      <section className="mx-auto mt-20 max-w-6xl px-4">
        <Reveal className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Inspiración</p>
          <h2 className="font-display text-3xl text-rose-950 md:text-5xl">Nuestro trabajo</h2>
          <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-medium text-rose-800 hover:underline">
            {BUSINESS.instagramHandle} en Instagram ↗
          </a>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.map((p, i) => (
            <Reveal
              key={p.id}
              delay={(i % 4) * 90}
              className={i === 0 ? "col-span-2 md:row-span-2" : ""}
            >
              <Link
                href={`/producto/${p.slug}`}
                className="group relative block aspect-square overflow-hidden rounded-3xl"
              >
                <SmartImage
                  src={p.image}
                  alt={p.name}
                  ratio={1}
                  sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[1400ms] group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 flex items-end bg-rose-950/0 p-4 transition duration-500 group-hover:bg-rose-950/45">
                  <span className="translate-y-4 text-sm font-semibold text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    ♥ {p.name}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CTA eventos ---------- */}
      <section className="mx-auto mt-20 max-w-6xl px-4">
        <Reveal className="grid overflow-hidden rounded-[2.5rem] bg-rose-950 text-white shadow-2xl shadow-rose-950/30 md:grid-cols-2">
          <div className="relative p-10 md:p-14">
            <Petals className="opacity-40" />
            <p className="relative text-xs font-semibold uppercase tracking-widest text-rose-300">Bodas · XV años · Corporativos</p>
            <h2 className="font-display relative mt-3 text-4xl md:text-5xl">Decoración floral para tu evento</h2>
            <p className="relative mt-4 text-rose-100/80">
              Bouquets de novia, centros de mesa, arcos y altares. Diseñamos cada detalle para que tu celebración sea
              inolvidable.
            </p>
            <Link
              href="/catalogo?categoria=bodas-eventos"
              className="relative mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-rose-950 transition duration-300 hover:-translate-y-0.5 hover:bg-rose-50 hover:shadow-lg"
            >
              Cotizar mi evento →
            </Link>
          </div>
          <div className="relative min-h-72 overflow-hidden">
            <div className="animate-ken-burns absolute inset-0">
              <SmartImage src={EVENTS} alt="Decoración floral para bodas" ratio={0.8} sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full" />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
