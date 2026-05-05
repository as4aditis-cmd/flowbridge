"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

type MoqBracket = "any" | "under1000" | "mid" | "5000plus";
type TimelineOption = "ASAP" | "1 month" | "2-3 months" | "3-6 months";

type Manufacturer = {
  id: string;
  name: string;
  contactNameForQuote: string;
  category: string;
  city: string;
  cityKey:
    | "Mumbai"
    | "Delhi"
    | "Bengaluru"
    | "Surat"
    | "Ludhiana"
    | "Pune"
    | "Chennai"
    | "Hyderabad";
  moq: number;
  moqDisplay: string;
  priceRange: string;
  rating: number;
  verified: boolean;
  turnaroundDays: number;
  specialization: string;
};

const CATEGORY_OPTIONS = [
  "All",
  "Food & FMCG",
  "Apparel & Textiles",
  "Electronics",
  "Beauty & Cosmetics",
  "Auto Parts",
  "Packaging",
] as const;

const CITY_OPTIONS = ["All Cities", "Mumbai", "Delhi", "Bengaluru", "Surat", "Ludhiana", "Pune", "Chennai", "Hyderabad"] as const;

const MANUFACTURERS: Manufacturer[] = [
  {
    id: "1",
    name: "Sharma Textiles Pvt Ltd",
    contactNameForQuote: "Sharma Textiles",
    category: "Apparel & Textiles",
    city: "Surat, Gujarat",
    cityKey: "Surat",
    moq: 500,
    moqDisplay: "500 units",
    priceRange: "₹180-350 per unit",
    rating: 4.8,
    verified: true,
    turnaroundDays: 15,
    specialization: "Cotton & polyester garments, uniforms, ethnic wear",
  },
  {
    id: "2",
    name: "FreshPack Foods Ltd",
    contactNameForQuote: "FreshPack Foods",
    category: "Food & FMCG",
    city: "Pune, Maharashtra",
    cityKey: "Pune",
    moq: 1000,
    moqDisplay: "1000 units",
    priceRange: "₹45-120 per unit",
    rating: 4.6,
    verified: true,
    turnaroundDays: 10,
    specialization: "Packaged snacks, namkeen, health foods, protein bars",
  },
  {
    id: "3",
    name: "TechAssemble Electronics",
    contactNameForQuote: "TechAssemble Electronics",
    category: "Electronics",
    city: "Bengaluru, Karnataka",
    cityKey: "Bengaluru",
    moq: 2000,
    moqDisplay: "2000 units",
    priceRange: "₹850-2400 per unit",
    rating: 4.7,
    verified: true,
    turnaroundDays: 21,
    specialization: "PCB assembly, IoT devices, consumer electronics, LED products",
  },
  {
    id: "4",
    name: "GlowCraft Cosmetics",
    contactNameForQuote: "GlowCraft Cosmetics",
    category: "Beauty & Cosmetics",
    city: "Mumbai, Maharashtra",
    cityKey: "Mumbai",
    moq: 500,
    moqDisplay: "500 units",
    priceRange: "₹120-380 per unit",
    rating: 4.9,
    verified: true,
    turnaroundDays: 12,
    specialization: "Skincare, haircare, organic beauty products, private label",
  },
  {
    id: "5",
    name: "AutoPrecision Parts",
    contactNameForQuote: "AutoPrecision Parts",
    category: "Auto Parts",
    city: "Pune, Maharashtra",
    cityKey: "Pune",
    moq: 5000,
    moqDisplay: "5000 units",
    priceRange: "₹25-180 per unit",
    rating: 4.5,
    verified: true,
    turnaroundDays: 18,
    specialization: "Metal stamping, plastic injection molding, engine components",
  },
  {
    id: "6",
    name: "Punjab Weavers Co-op",
    contactNameForQuote: "Punjab Weavers",
    category: "Apparel & Textiles",
    city: "Ludhiana, Punjab",
    cityKey: "Ludhiana",
    moq: 300,
    moqDisplay: "300 units",
    priceRange: "₹220-480 per unit",
    rating: 4.7,
    verified: true,
    turnaroundDays: 20,
    specialization: "Woolen products, winter wear, sportswear, premium knitwear",
  },
  {
    id: "7",
    name: "NaturePure Organics",
    contactNameForQuote: "NaturePure Organics",
    category: "Food & FMCG",
    city: "Delhi, NCR",
    cityKey: "Delhi",
    moq: 800,
    moqDisplay: "800 units",
    priceRange: "₹85-220 per unit",
    rating: 4.8,
    verified: true,
    turnaroundDays: 8,
    specialization: "Organic foods, ayurvedic products, cold-pressed oils, superfoods",
  },
  {
    id: "8",
    name: "PackRight Solutions",
    contactNameForQuote: "PackRight Solutions",
    category: "Packaging",
    city: "Chennai, Tamil Nadu",
    cityKey: "Chennai",
    moq: 10000,
    moqDisplay: "10000 units",
    priceRange: "₹8-45 per unit",
    rating: 4.6,
    verified: true,
    turnaroundDays: 7,
    specialization: "Eco-friendly packaging, boxes, pouches, custom printed packaging",
  },
];

function matchesMoqBracket(moq: number, bracket: MoqBracket) {
  if (bracket === "any") return true;
  if (bracket === "under1000") return moq < 1000;
  if (bracket === "mid") return moq >= 1000 && moq < 5000;
  return moq >= 5000;
}

function StarRating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Rating ${value} out of 5`}>
      <span className="font-semibold tabular-nums text-[#F59E0B]">{value}</span>
      <span className="text-lg leading-none text-amber-400" aria-hidden>
        ★
      </span>
    </span>
  );
}

const initialQuoteForm = {
  productDescription: "",
  quantity: "",
  targetPrice: "",
  timeline: "ASAP" as TimelineOption,
  email: "",
};

export default function MakeBridgePage() {
  const [category, setCategory] = useState<(typeof CATEGORY_OPTIONS)[number]>("All");
  const [moqFilter, setMoqFilter] = useState<MoqBracket>("any");
  const [city, setCity] = useState<(typeof CITY_OPTIONS)[number]>("All Cities");
  const [search, setSearch] = useState("");

  const [detailsManufacturer, setDetailsManufacturer] = useState<Manufacturer | null>(null);
  const [quoteManufacturer, setQuoteManufacturer] = useState<Manufacturer | null>(null);
  const [quoteForm, setQuoteForm] = useState(initialQuoteForm);
  const [quoteSuccess, setQuoteSuccess] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MANUFACTURERS.filter((m) => {
      if (category !== "All" && m.category !== category) return false;
      if (!matchesMoqBracket(m.moq, moqFilter)) return false;
      if (city !== "All Cities" && m.cityKey !== city) return false;
      if (q) {
        const blob = `${m.name} ${m.city} ${m.category} ${m.specialization}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [category, moqFilter, city, search]);

  const closeDetails = () => setDetailsManufacturer(null);

  const openQuote = (m: Manufacturer) => {
    setQuoteSuccess(null);
    setQuoteForm(initialQuoteForm);
    setQuoteManufacturer(m);
  };

  const closeQuote = () => {
    setQuoteManufacturer(null);
    setQuoteSuccess(null);
    setQuoteForm(initialQuoteForm);
  };

  const handleQuoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!quoteManufacturer) return;
    setQuoteSuccess(
      `Quote request sent! ${quoteManufacturer.contactNameForQuote} will contact you within 24 hours.`,
    );
  };

  const inputBase =
    "w-full rounded-lg border border-[#0D1B2A]/20 bg-white px-3 py-2 text-sm text-[#0D1B2A] outline-none ring-[#F59E0B]/40 transition focus:ring-2";

  const selectBase =
    "w-full rounded-lg border border-white/15 bg-[#102336] px-3 py-2 text-sm text-slate-100 outline-none ring-[#F59E0B]/50 transition focus:ring-2 md:min-w-0";

  return (
    <div className="min-h-screen bg-[#081522] text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-10">
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center rounded-lg border border-[#F59E0B]/50 px-3 py-2 text-sm font-semibold text-[#F59E0B] transition hover:bg-[#F59E0B] hover:text-[#0D1B2A]"
          >
            ← Back to dashboard
          </Link>
        </div>

        <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1B2A] px-5 py-6 sm:px-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl"
          />
          <h1 className="text-balance text-2xl font-extrabold tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-[#F59E0B] via-amber-200 to-teal-300 bg-clip-text text-transparent">
              MakeBridge — Manufacturing Marketplace
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Find verified contract manufacturers for your brand
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-white/10 bg-[#0D1B2A] px-4 py-4 sm:px-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400 lg:col-span-1">
              Category
              <select
                className={`${selectBase} mt-1.5`}
                value={category}
                onChange={(event) => setCategory(event.target.value as (typeof CATEGORY_OPTIONS)[number])}
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
              MOQ
              <select className={`${selectBase} mt-1.5`} value={moqFilter} onChange={(e) => setMoqFilter(e.target.value as MoqBracket)}>
                <option value="any">Any MOQ</option>
                <option value="under1000">Under 1000</option>
                <option value="mid">1000-5000</option>
                <option value="5000plus">5000+</option>
              </select>
            </label>

            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
              City
              <select
                className={`${selectBase} mt-1.5`}
                value={city}
                onChange={(event) => setCity(event.target.value as (typeof CITY_OPTIONS)[number])}
              >
                {CITY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400 sm:col-span-2 lg:col-span-1 xl:col-span-2">
              Search
              <input
                type="search"
                placeholder="Search manufacturers..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className={`${selectBase} mt-1.5 placeholder:text-slate-500`}
              />
            </label>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Showing {filtered.length} manufacturer{filtered.length === 1 ? "" : "s"}
          </p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <article
              key={m.id}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-[#0D1B2A]/40 bg-white shadow-lg shadow-black/20 transition hover:border-[#F59E0B]/50 hover:shadow-[#F59E0B]/10"
            >
              {m.verified ? (
                <span className="absolute right-4 top-4 rounded-full border border-[#F59E0B]/70 bg-[#F59E0B]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">
                  Verified ✓
                </span>
              ) : null}

              <div className="flex flex-1 flex-col px-5 pb-5 pt-5 pr-36 sm:pr-40">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#F59E0B]/90">{m.category}</p>
                <h2 className="mt-1 text-lg font-bold leading-snug text-[#0D1B2A]">{m.name}</h2>
                <p className="mt-1 text-sm text-slate-600">{m.city}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#0D1B2A]/10 pt-4">
                  <StarRating value={m.rating} />
                </div>

                <dl className="mt-4 grid gap-3 text-sm">
                  <div className="flex flex-wrap gap-4 rounded-xl bg-[#0D1B2A]/5 px-3 py-2.5">
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">MOQ</dt>
                      <dd className="mt-0.5 text-base font-bold text-[#0D1B2A]">{m.moqDisplay}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Price</dt>
                      <dd className="mt-0.5 font-semibold text-[#B45309]">{m.priceRange}</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Turnaround</span>
                    <span className="font-medium text-[#0D1B2A]">{m.turnaroundDays} days</span>
                  </div>
                </dl>

                <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-600">{m.specialization}</p>

                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDetailsManufacturer(m)}
                    className="rounded-lg border border-[#0D1B2A]/25 px-3 py-2.5 text-sm font-semibold text-[#0D1B2A] transition hover:border-[#0D1B2A] hover:bg-[#0D1B2A]/5"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuote(m)}
                    className="rounded-lg bg-[#F59E0B] px-3 py-2.5 text-sm font-semibold text-[#0D1B2A] transition hover:bg-amber-400"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-sm text-slate-400">
            No manufacturers match your filters. Try adjusting MOQ, city, or search.
          </p>
        ) : null}
      </div>

      {detailsManufacturer ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center" role="dialog" aria-modal="true">
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={closeDetails} />
          <div
            role="document"
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#0D1B2A]/25 bg-white p-6 text-[#0D1B2A] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#F59E0B]">{detailsManufacturer.category}</p>
                <h3 className="mt-1 text-xl font-bold">{detailsManufacturer.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{detailsManufacturer.city}</p>
              </div>
              <button
                type="button"
                onClick={closeDetails}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                <dt className="text-slate-500">Rating</dt>
                <dd>
                  <StarRating value={detailsManufacturer.rating} />
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                <dt className="text-slate-500">Verified</dt>
                <dd className="font-semibold text-emerald-600">{detailsManufacturer.verified ? "Yes" : "No"}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                <dt className="text-slate-500">MOQ</dt>
                <dd className="font-semibold">{detailsManufacturer.moqDisplay}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                <dt className="text-slate-500">Price range</dt>
                <dd className="font-semibold text-[#B45309]">{detailsManufacturer.priceRange}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                <dt className="text-slate-500">Turnaround</dt>
                <dd className="font-semibold">{detailsManufacturer.turnaroundDays} days</dd>
              </div>
              <div>
                <dt className="text-slate-500">Specialization</dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{detailsManufacturer.specialization}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => {
                closeDetails();
                openQuote(detailsManufacturer);
              }}
              className="mt-6 w-full rounded-lg bg-[#0D1B2A] py-3 text-sm font-semibold text-white transition hover:bg-[#162b45]"
            >
              Request Quote
            </button>
          </div>
        </div>
      ) : null}

      {quoteManufacturer ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center" role="dialog" aria-modal="true">
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Close backdrop" onClick={closeQuote} />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#0D1B2A]/25 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold text-[#0D1B2A]">{quoteManufacturer.name}</h3>
              <button
                type="button"
                onClick={closeQuote}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            {quoteSuccess ? (
              <p className="mt-6 rounded-xl border border-emerald-300/60 bg-emerald-50 px-4 py-3 text-sm font-medium leading-relaxed text-emerald-900">
                {quoteSuccess}
              </p>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleQuoteSubmit}>
                <div>
                  <label htmlFor="productDescription" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Your Product Description
                  </label>
                  <textarea
                    id="productDescription"
                    required
                    rows={4}
                    value={quoteForm.productDescription}
                    onChange={(e) => setQuoteForm((previous) => ({ ...previous, productDescription: e.target.value }))}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="quantity" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Quantity Required
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min={1}
                    required
                    value={quoteForm.quantity}
                    onChange={(e) => setQuoteForm((previous) => ({ ...previous, quantity: e.target.value }))}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="targetPrice" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Target Price Per Unit ₹
                  </label>
                  <input
                    id="targetPrice"
                    type="number"
                    min={0}
                    step="0.01"
                    required
                    value={quoteForm.targetPrice}
                    onChange={(e) => setQuoteForm((previous) => ({ ...previous, targetPrice: e.target.value }))}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="timeline" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Timeline Needed
                  </label>
                  <select
                    id="timeline"
                    value={quoteForm.timeline}
                    onChange={(e) =>
                      setQuoteForm((previous) => ({ ...previous, timeline: e.target.value as TimelineOption }))
                    }
                    className={`${inputBase} bg-white`}
                  >
                    <option value="ASAP">ASAP</option>
                    <option value="1 month">1 month</option>
                    <option value="2-3 months">2-3 months</option>
                    <option value="3-6 months">3-6 months</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contactEmail" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Your Contact Email
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm((previous) => ({ ...previous, email: e.target.value }))}
                    className={inputBase}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#F59E0B] px-4 py-3 text-sm font-bold text-[#0D1B2A] transition hover:bg-amber-400"
                >
                  Send Quote Request
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
