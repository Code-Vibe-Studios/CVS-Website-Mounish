"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (response.ok) router.replace("/admin"); else setError("Invalid password.");
  }
  return <main className="admin-login"><form onSubmit={submit} className="admin-login__card"><div className="brand"><span className="brand-mark" aria-hidden="true"><i /><b /><em /></span><span>Code Vibe Studios</span></div><p className="eyebrow">Owner workspace</p><h1>Welcome back.</h1><label>Password<input name="password" type="password" autoFocus required /></label><button className="button" type="submit">Sign in</button>{error && <p className="form-message form-message--error">{error}</p>}</form></main>;
}
