"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const stats = [
  { label: "Invoices Submitted", value: "0" },
  { label: "Amount Financed", value: "₹0" },
  { label: "Manufacturers Available", value: "8" },
  { label: "Quotes Sent", value: "0" },
];

const modules = [
  {
    title: "PayBridge",
    description: "Invoice financing and early-payment workflows for your business.",
    href: "/paybridge",
    accent: "border-[#00B4D8] shadow-[#00B4D8]/10",
  },
  {
    title: "MakeBridge",
    description: "Explore and connect with verified manufacturing partners.",
    href: "/makebridge",
    accent: "border-amber-400 shadow-amber-400/10",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setUserEmail(data.user.email ?? "User");
      setIsCheckingAuth(false);
    };

    void checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#081522] text-slate-100">
        <p className="text-sm text-slate-300">Checking your session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#081522] text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <aside className="flex w-full flex-col border-b border-white/10 bg-[#0D1B2A] p-5 lg:w-64 lg:border-b-0 lg:border-r lg:p-6">
          <p className="text-2xl font-bold tracking-tight text-[#00B4D8]">FlowBridge</p>

          <nav className="mt-6 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4 lg:mt-10 lg:grid-cols-1">
            <Link href="/dashboard" className="rounded-lg bg-[#00B4D8]/15 px-4 py-3 font-semibold text-[#74d9ec]">
              Dashboard
            </Link>
            <Link href="/paybridge" className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-white/5 hover:text-white">
              PayBridge
            </Link>
            <Link href="/makebridge" className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-white/5 hover:text-white">
              MakeBridge
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-[#00B4D8]/40 px-4 py-3 font-semibold text-[#00B4D8] transition hover:bg-[#00B4D8] hover:text-[#0D1B2A]"
            >
              Logout
            </button>
          </nav>
        </aside>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <header className="rounded-2xl border border-white/10 bg-[#0D1B2A] px-5 py-4 sm:px-6">
            <h1 className="text-2xl font-bold text-white sm:text-3xl">Welcome to FlowBridge</h1>
            <p className="mt-2 text-sm text-slate-300">Hello, {userEmail}</p>
          </header>

          <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <article key={stat.label} className="rounded-xl border border-white/10 bg-[#102336] p-5">
                <p className="text-xs uppercase tracking-wide text-slate-400">{stat.label}</p>
                <p className="mt-3 text-2xl font-bold text-[#00B4D8]">{stat.value}</p>
              </article>
            ))}
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            {modules.map((module) => (
              <Link
                key={module.title}
                href={module.href}
                className={`block rounded-2xl border bg-[#102336] p-8 shadow-lg transition hover:-translate-y-0.5 hover:bg-[#15304a] ${module.accent}`}
              >
                <h2 className="text-3xl font-bold text-white">{module.title}</h2>
                <p className="mt-4 text-sm text-slate-200">{module.description}</p>
                <p className="mt-8 text-sm font-semibold text-[#00B4D8]">Open module -&gt;</p>
              </Link>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
