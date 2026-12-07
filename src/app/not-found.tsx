import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-6xl">🥀</p>
      <h1 className="font-display mt-4 text-4xl text-rose-950">No encontramos esta página</h1>
      <p className="mt-3 text-stone-500">Puede que el producto o pedido ya no exista o el código sea incorrecto.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/catalogo" className="btn-primary">Ver catálogo</Link>
        <Link href="/seguimiento" className="btn-outline">Buscar pedido</Link>
      </div>
    </div>
  );
}
