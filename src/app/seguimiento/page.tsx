import { redirect } from "next/navigation";

export default async function SeguimientoPage({ searchParams }: { searchParams: Promise<{ codigo?: string }> }) {
  const { codigo } = await searchParams;
  if (codigo?.trim()) redirect(`/pedido/${encodeURIComponent(codigo.trim().toUpperCase())}`);

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-5xl">🔎</p>
      <h1 className="font-display mt-4 text-4xl text-rose-950">Seguimiento de pedido</h1>
      <p className="mt-3 text-stone-500">Ingresa el código que recibiste al enviar tu solicitud (ej. AF-7KQ2MX).</p>
      <form action="/seguimiento" className="mt-8 flex gap-2">
        <input name="codigo" required placeholder="AF-XXXXXX" className="input rounded-full uppercase" />
        <button className="btn-primary">Buscar</button>
      </form>
    </div>
  );
}
