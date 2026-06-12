"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Hotel } from "lucide-react";
import { adminUsers } from "@/lib/mock-data";
import { useAuthStore } from "@/store/auth-store";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [username, setUsername] = useState("priya.sharma");
  const [mpin, setMpin] = useState("");
  const [showMpin, setShowMpin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) router.replace("/admin");
  }, [isAuthenticated, router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = login(username, mpin);
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    router.push("/admin");
  }

  return (
    <div className="min-h-screen bg-[#F4F5FA] lg:grid lg:grid-cols-2">
      <div className="relative hidden overflow-hidden horizon-gradient p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            Demo scaffold · JavaScript only
          </div>
          <h1 className="mt-8 font-[family-name:var(--font-poppins)] text-4xl font-bold leading-tight">
            Hotel Front Office
            <br />
            Administration
          </h1>
          <p className="mt-4 max-w-md text-sm text-white/80">
            Next.js 16 + React 19 starter with Zustand state management. MPIN login and dashboard demo screens included.
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
          <p className="text-sm font-semibold">Demo credentials</p>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            {adminUsers.filter((u) => u.status === "Active").map((u) => (
              <li key={u.id}>
                {u.username} · MPIN {u.mpin} · {u.role}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex size-12 items-center justify-center rounded-2xl horizon-gradient text-white">
              <Hotel className="size-6" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#2B3674]">
                StayBuddy
              </p>
              <p className="text-sm text-[#707EAE]">Front Office Admin</p>
            </div>
          </div>

          <div className="card p-8">
            <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#2B3674]">
              Sign in
            </h2>
            <p className="mt-2 text-sm text-[#707EAE]">
              Use your username and 4-digit MPIN
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="username" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#2B3674]">
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  className="input-field"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="priya.sharma"
                  required
                  autoComplete="username"
                />
              </div>

              <div>
                <label htmlFor="mpin" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#2B3674]">
                  MPIN
                </label>
                <div className="relative">
                  <input
                    id="mpin"
                    name="mpin"
                    type={showMpin ? "text" : "password"}
                    className="input-field pr-12"
                    value={mpin}
                    onChange={(e) => setMpin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="4-digit PIN"
                    maxLength={4}
                    inputMode="numeric"
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A3AED0] hover:text-[#4318FF]"
                    onClick={() => setShowMpin((v) => !v)}
                    aria-label={showMpin ? "Hide MPIN" : "Show MPIN"}
                  >
                    {showMpin ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="rounded-xl bg-[#EE5D50]/10 px-4 py-3 text-sm text-[#EE5D50]">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading ? "Signing in…" : "Sign In with MPIN"}
              </button>
            </form>

            <div className="mt-6 space-y-2 border-t border-[#4318FF]/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#A3AED0]">
                Quick fill
              </p>
              {adminUsers.filter((u) => u.status === "Active").map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[#707EAE] transition hover:bg-[#F4F7FE]"
                  onClick={() => {
                    setUsername(u.username);
                    setMpin(u.mpin);
                  }}
                >
                  <span>
                    {u.username} · {u.role}
                  </span>
                  <span className="font-semibold text-[#4318FF]">MPIN {u.mpin}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
