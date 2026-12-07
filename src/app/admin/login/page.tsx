import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="grid min-h-screen place-items-center bg-rose-50 px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl shadow-rose-900/5 ring-1 ring-rose-100">
        <div className="text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-rose-900 text-xl text-white">✿</span>
          <h1 className="font-display mt-3 text-2xl text-rose-950">Panel Anavia Flores</h1>
          <p className="text-sm text-stone-500">Ingresa la contraseña de administrador</p>
        </div>
        <LoginForm />
        <p className="mt-4 text-center text-xs text-stone-400">
          Contraseña por defecto: <code>anavia2025</code> (configurable con ADMIN_PASSWORD)
        </p>
      </div>
    </div>
  );
}
