"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setIsSubmitting(false);
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0D1B2A] px-4 py-10 text-slate-100 sm:px-6">
      <main className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md items-center">
        <div className="w-full rounded-2xl border border-white/10 bg-[#102336] p-6 shadow-xl shadow-black/30 sm:p-8">
          <p className="text-center text-3xl font-bold tracking-tight text-[#00B4D8]">FlowBridge</p>
          <h1 className="mt-6 text-center text-3xl font-bold text-white">Welcome Back</h1>

          <form className="mt-8 space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-slate-600 bg-[#0B1724] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00B4D8]"
                placeholder="you@company.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-slate-600 bg-[#0B1724] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00B4D8]"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#00B4D8] px-4 py-3 text-sm font-semibold text-[#0D1B2A] transition hover:bg-[#45c5e2]"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>

            {error && <p className="text-sm text-red-400">{error}</p>}
          </form>

          <p className="mt-6 text-center text-sm text-slate-300">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold text-[#00B4D8] hover:text-[#7ad9ec]">
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
