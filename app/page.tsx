import Link from "next/link";

export default function Home() {
  const primaryButtonClass =
    "rounded-xl bg-[#00B4D8] px-7 py-3 text-sm font-semibold text-[#0D1B2A] transition hover:bg-[#54c8e2]";
  const secondaryButtonClass =
    "rounded-xl border border-slate-500 bg-slate-900/60 px-7 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#00B4D8] hover:text-[#00B4D8]";

  return (
    <div className="min-h-screen bg-[#0D1B2A] text-slate-100">
      <header className="border-b border-white/10">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <p className="text-2xl font-bold tracking-tight text-[#00B4D8]">FlowBridge</p>
          <Link
            href="/signup"
            className="rounded-full border border-[#00B4D8]/60 bg-[#00B4D8]/10 px-5 py-2 text-sm font-semibold text-[#00B4D8] transition hover:bg-[#00B4D8] hover:text-[#0D1B2A]"
          >
            Get Started
          </Link>
        </div>
      </header>

      <main>
        <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Bridging India&apos;s SME Supply Chain Gap
            </h1>
            <p className="mt-6 text-base text-slate-300 sm:text-lg">
              Fair Payments · Flexible Manufacturing · Funded Growth
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/login" className={primaryButtonClass}>
                Finance My Invoice
              </Link>
              <Link href="/login" className={secondaryButtonClass}>
                Find Manufacturers
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-6 pb-20 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#00B4D8] bg-[#102336] p-7 shadow-lg shadow-[#00B4D8]/10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#00B4D8]/20 text-2xl">
                ₹
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">PayBridge</h2>
              <p className="mt-2 text-sm font-medium text-[#72d7eb]">Invoice Financing &amp; Early Payment</p>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-200">
                <li>• Unlock invoice value instantly and improve your working capital flow.</li>
                <li>• Access early payouts at competitive 4-8% financing rates.</li>
                <li>• Reduce payment delays from large buyers and avoid cash crunch cycles.</li>
                <li>• Submit invoices digitally with transparent approval and disbursal tracking.</li>
                <li>• Grow faster with predictable cash to fund payroll, inventory, and operations.</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-amber-400 bg-[#102336] p-7 shadow-lg shadow-amber-400/10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/20 text-2xl">
                🏭
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">MakeBridge</h2>
              <p className="mt-2 text-sm font-medium text-amber-300">Verified Manufacturing Marketplace</p>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-200">
                <li>• Discover verified manufacturers across key clusters in India.</li>
                <li>• Compare capabilities, certifications, and turnaround timelines in one place.</li>
                <li>• Place orders with flexible MOQs tailored for SME-scale production runs.</li>
                <li>• Match with partners for prototyping, pilot batches, or full-scale manufacturing.</li>
                <li>• Build reliable supply chains with quality-first, performance-tracked vendors.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-10">
          <div className="rounded-2xl border border-white/10 bg-[#0f2234] p-7 sm:p-10">
            <h3 className="text-3xl font-bold text-white">How It Works</h3>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div>
                <p className="text-lg font-semibold text-[#00B4D8]">PayBridge</p>
                <ol className="mt-4 space-y-4 text-sm text-slate-200">
                  <li>
                    <span className="mr-2 font-bold text-white">1.</span>
                    Upload approved invoices from your buyer contracts.
                  </li>
                  <li>
                    <span className="mr-2 font-bold text-white">2.</span>
                    Receive financing offers from partner institutions.
                  </li>
                  <li>
                    <span className="mr-2 font-bold text-white">3.</span>
                    Select the best 4-8% rate and confirm disbursal.
                  </li>
                  <li>
                    <span className="mr-2 font-bold text-white">4.</span>
                    Get paid early while settlement completes at due date.
                  </li>
                </ol>
              </div>
              <div>
                <p className="text-lg font-semibold text-amber-300">MakeBridge</p>
                <ol className="mt-4 space-y-4 text-sm text-slate-200">
                  <li>
                    <span className="mr-2 font-bold text-white">1.</span>
                    Define product specifications, quantities, and timelines.
                  </li>
                  <li>
                    <span className="mr-2 font-bold text-white">2.</span>
                    Browse and shortlist verified manufacturers.
                  </li>
                  <li>
                    <span className="mr-2 font-bold text-white">3.</span>
                    Compare quotes, MOQs, and production capabilities.
                  </li>
                  <li>
                    <span className="mr-2 font-bold text-white">4.</span>
                    Finalize your partner and track execution milestones.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-7">
        <div className="mx-auto w-full max-w-7xl px-6 text-center text-sm text-slate-300 lg:px-10">
          FlowBridge — Built for Bharat. Designed to Scale.
        </div>
      </footer>
    </div>
  );
}
