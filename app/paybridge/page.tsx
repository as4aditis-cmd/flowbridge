"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

type RiskAssessment = {
  score: number;
  decision: "APPROVED" | "UNDER REVIEW" | "REJECTED";
  interest_rate: string;
  reason: string;
  approval_time: string;
};

type InvoiceFormData = {
  businessName: string;
  buyerCompanyName: string;
  invoiceAmount: string;
  invoiceDate: string;
  paymentDueDate: string;
  description: string;
};

const initialFormData: InvoiceFormData = {
  businessName: "",
  buyerCompanyName: "",
  invoiceAmount: "",
  invoiceDate: "",
  paymentDueDate: "",
  description: "",
};

const pastInvoices = [
  {
    business: "Sharma Textiles",
    buyer: "Reliance Retail",
    amount: "₹4,50,000",
    score: 82,
    decision: "APPROVED",
    date: "01 May 2026",
  },
  {
    business: "Kumar Electronics",
    buyer: "Tata Motors",
    amount: "₹1,20,000",
    score: 61,
    decision: "UNDER REVIEW",
    date: "03 May 2026",
  },
  {
    business: "Fresh Foods Pvt",
    buyer: "D-Mart",
    amount: "₹8,75,000",
    score: 78,
    decision: "APPROVED",
    date: "04 May 2026",
  },
];

function getScoreStyles(score: number) {
  if (score > 70) {
    return "border-emerald-400 text-emerald-300";
  }

  if (score >= 50) {
    return "border-amber-400 text-amber-300";
  }

  return "border-rose-400 text-rose-300";
}

function getDecisionBadgeStyles(decision: RiskAssessment["decision"]) {
  if (decision === "APPROVED") {
    return "border-emerald-400/60 bg-emerald-500/10 text-emerald-300";
  }

  if (decision === "UNDER REVIEW") {
    return "border-amber-400/60 bg-amber-500/10 text-amber-300";
  }

  return "border-rose-400/60 bg-rose-500/10 text-rose-300";
}

export default function PayBridgePage() {
  const router = useRouter();
  const [formData, setFormData] = useState<InvoiceFormData>(initialFormData);
  const [result, setResult] = useState<RiskAssessment | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/risk-assess", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Could not complete risk assessment.");
      }

      const data = (await response.json()) as RiskAssessment;
      setResult(data);
    } catch {
      setError("Assessment failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#081522] text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <aside className="flex w-full flex-col border-b border-white/10 bg-[#0D1B2A] p-5 lg:w-64 lg:border-b-0 lg:border-r lg:p-6">
          <Link href="/dashboard" className="text-2xl font-bold tracking-tight text-[#00B4D8]">
            FlowBridge
          </Link>

          <nav className="mt-6 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4 lg:mt-10 lg:grid-cols-1">
            <Link href="/dashboard" className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-white/5 hover:text-white">
              Dashboard
            </Link>
            <span className="rounded-lg bg-[#00B4D8]/15 px-4 py-3 font-semibold text-[#74d9ec]" aria-current="page">
              PayBridge
            </span>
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
          <header className="mb-6 rounded-2xl border border-white/10 bg-[#0D1B2A] px-5 py-5">
            <h1 className="text-2xl font-bold text-[#00B4D8] sm:text-3xl">PayBridge — Invoice Financing</h1>
          </header>

          <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-[#0D1B2A] p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-white">Invoice Submission</h2>
            <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="businessName" className="mb-1 block text-sm text-slate-300">
                  Business Name
                </label>
                <input
                  id="businessName"
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={(event) => setFormData((prev) => ({ ...prev, businessName: event.target.value }))}
                  className="w-full rounded-lg border border-white/15 bg-[#102336] px-3 py-2 text-sm text-white outline-none ring-[#00B4D8]/60 transition focus:ring-2"
                />
              </div>

              <div>
                <label htmlFor="buyerCompanyName" className="mb-1 block text-sm text-slate-300">
                  Buyer Company Name
                </label>
                <input
                  id="buyerCompanyName"
                  type="text"
                  required
                  value={formData.buyerCompanyName}
                  onChange={(event) => setFormData((prev) => ({ ...prev, buyerCompanyName: event.target.value }))}
                  className="w-full rounded-lg border border-white/15 bg-[#102336] px-3 py-2 text-sm text-white outline-none ring-[#00B4D8]/60 transition focus:ring-2"
                />
              </div>

              <div>
                <label htmlFor="invoiceAmount" className="mb-1 block text-sm text-slate-300">
                  Invoice Amount in ₹
                </label>
                <input
                  id="invoiceAmount"
                  type="number"
                  min="0"
                  required
                  value={formData.invoiceAmount}
                  onChange={(event) => setFormData((prev) => ({ ...prev, invoiceAmount: event.target.value }))}
                  className="w-full rounded-lg border border-white/15 bg-[#102336] px-3 py-2 text-sm text-white outline-none ring-[#00B4D8]/60 transition focus:ring-2"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="invoiceDate" className="mb-1 block text-sm text-slate-300">
                    Invoice Date
                  </label>
                  <input
                    id="invoiceDate"
                    type="date"
                    required
                    value={formData.invoiceDate}
                    onChange={(event) => setFormData((prev) => ({ ...prev, invoiceDate: event.target.value }))}
                    className="w-full rounded-lg border border-white/15 bg-[#102336] px-3 py-2 text-sm text-white outline-none ring-[#00B4D8]/60 transition focus:ring-2"
                  />
                </div>

                <div>
                  <label htmlFor="paymentDueDate" className="mb-1 block text-sm text-slate-300">
                    Payment Due Date
                  </label>
                  <input
                    id="paymentDueDate"
                    type="date"
                    required
                    value={formData.paymentDueDate}
                    onChange={(event) => setFormData((prev) => ({ ...prev, paymentDueDate: event.target.value }))}
                    className="w-full rounded-lg border border-white/15 bg-[#102336] px-3 py-2 text-sm text-white outline-none ring-[#00B4D8]/60 transition focus:ring-2"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className="mb-1 block text-sm text-slate-300">
                  Description of Goods/Services
                </label>
                <textarea
                  id="description"
                  required
                  value={formData.description}
                  onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))}
                  rows={4}
                  className="w-full rounded-lg border border-white/15 bg-[#102336] px-3 py-2 text-sm text-white outline-none ring-[#00B4D8]/60 transition focus:ring-2"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#00B4D8] px-4 py-2.5 text-sm font-semibold text-[#0D1B2A] transition hover:bg-[#23c8e6] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#0D1B2A]/50 border-t-[#0D1B2A]" />
                    Assessing...
                  </span>
                ) : (
                  "Get Instant Assessment"
                )}
              </button>
            </form>
            {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#0D1B2A] p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-white">Assessment Result</h2>
            {result ? (
              <div className="mt-5 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-24 w-24 items-center justify-center rounded-full border-4 text-3xl font-bold ${getScoreStyles(result.score)}`}
                  >
                    {result.score}
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${getDecisionBadgeStyles(result.decision)}`}>
                    {result.decision}
                  </span>
                </div>

                <div className="space-y-1 text-sm text-slate-200">
                  <p>
                    <span className="text-slate-400">Interest Rate: </span>
                    {result.interest_rate}
                  </p>
                  <p>
                    <span className="text-slate-400">Approval Time: </span>
                    {result.approval_time}
                  </p>
                  <p>
                    <span className="text-slate-400">Reason: </span>
                    {result.reason}
                  </p>
                </div>

                {result.decision === "APPROVED" ? (
                  <div className="rounded-xl border border-emerald-400/50 bg-emerald-500/10 p-4 text-emerald-200">
                    <p className="font-semibold">Congratulations!</p>
                    <p className="mt-1 text-sm">Your invoice is eligible for financing with favorable terms.</p>
                  </div>
                ) : null}

                {result.decision === "REJECTED" ? (
                  <div className="rounded-xl border border-amber-400/50 bg-amber-500/10 p-4 text-amber-200">
                    <p className="font-semibold">Not approved right now.</p>
                    <p className="mt-1 text-sm">
                      Improve invoice detail clarity, reduce payment delays, and prioritize strong buyer profiles for better approval odds.
                    </p>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#102336] p-4 text-sm text-slate-300">
                Submit an invoice to view your AI risk score and financing decision.
              </div>
            )}
          </article>
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#0D1B2A] p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-white">Past Invoices</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-300">
                  <th className="px-3 py-2 font-medium">Business</th>
                  <th className="px-3 py-2 font-medium">Buyer</th>
                  <th className="px-3 py-2 font-medium">Amount</th>
                  <th className="px-3 py-2 font-medium">Score</th>
                  <th className="px-3 py-2 font-medium">Decision</th>
                  <th className="px-3 py-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {pastInvoices.map((invoice) => (
                  <tr key={`${invoice.business}-${invoice.date}`} className="border-b border-white/5 text-slate-200">
                    <td className="px-3 py-2">{invoice.business}</td>
                    <td className="px-3 py-2">{invoice.buyer}</td>
                    <td className="px-3 py-2">{invoice.amount}</td>
                    <td className="px-3 py-2">{invoice.score}</td>
                    <td className="px-3 py-2">{invoice.decision}</td>
                    <td className="px-3 py-2">{invoice.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        </main>
      </div>
    </div>
  );
}
