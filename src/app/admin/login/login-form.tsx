"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="mt-6 space-y-3">
      <input name="password" type="password" required placeholder="Contraseña" className="input" />
      {state?.error && <p className="text-sm text-rose-700">{state.error}</p>}
      <button disabled={pending} className="btn-primary w-full">
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
