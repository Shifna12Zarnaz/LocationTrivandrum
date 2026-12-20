"use client";
import { useState } from "react";

export default function Login() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setPending(true); setError(null);
    const fd = new FormData(e.currentTarget);
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }) });
    if (!r.ok) { setError("Email or password is wrong."); setPending(false); return; }
    window.location.href = "/admin";
  }
  return (
    <main className="grid min-h-svh place-items-center bg-charcoal p-5">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 bg-ivory p-6">
        <h1 className="font-serif text-3xl">Staff sign in</h1>
        <label className="block text-sm font-medium">Email<input name="email" type="email" required autoComplete="username" className="mt-1 h-11 w-full border border-brass/50 bg-white px-3" /></label>
        <label className="block text-sm font-medium">Password<input name="password" type="password" required autoComplete="current-password" className="mt-1 h-11 w-full border border-brass/50 bg-white px-3" /></label>
        {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
        <button disabled={pending} className="h-11 w-full bg-oak font-medium disabled:opacity-50">{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}
