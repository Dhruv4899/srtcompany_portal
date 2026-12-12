import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { categories } from "../data/catalog";
import { waLink } from "../utils/whatsapp";
import { mailLink } from "../utils/mail";
import { ProductImage } from "./ProductCard";

// Products page: sirf category ki image (us me saare items dikhte hain). Individual item tiles nahi.
export default function CategoryExplorer({ initialCategory }) {
  const [active, setActive] = useState(initialCategory || categories[0].id);
  const category = categories.find((c) => c.id === active) || categories[0];

  return (
    <>
      {/* Page header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-300">
            Products
          </p>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Supplies for Solar, Wind &amp; Renewable Energy
          </h1>
          <p className="mt-2 text-slate-200">
            {categories.length} product categories. Pick a category to see our
            range.
          </p>
        </div>
      </div>

      <section className="mx-auto grid max-w-[88rem] grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
        {/* Desktop: sticky category list with thumbnails */}
        <aside className="hidden lg:block">
          <nav
            aria-label="Product categories"
            className="sticky top-24 space-y-1 rounded-2xl border bg-white p-2 shadow-sm"
          >
            {categories.map((c) => {
              const on = active === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={`group flex w-full items-center gap-3 rounded-xl p-2 text-left text-sm font-medium transition ${
                    on
                      ? "bg-blue-700 text-white shadow"
                      : "text-slate-700 hover:bg-blue-50 hover:text-blue-800"
                  }`}
                >
                  <img
                    src={c.thumb}
                    alt=""
                    loading="lazy"
                    width="64"
                    height="36"
                    className={`h-9 w-16 shrink-0 rounded-md object-cover ring-1 transition duration-300 group-hover:scale-105 ${
                      on ? "ring-white/40" : "ring-slate-200"
                    }`}
                  />
                  <span className="min-w-0 flex-1 leading-tight">{c.name}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0">
          {/* Mobile/tablet: category pills.
              Phone: ek line me side-scroll (shrink-0 => naam pill ke andar hi rehta hai, bahar nahi nikalta).
              Tablet: pills wrap hokar sab ek saath dikhte hain. */}
          <div className="relative -mx-4 mb-6 lg:hidden">
            <div
              role="tablist"
              aria-label="Product categories"
              className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-4 pb-2 md:flex-wrap md:overflow-visible"
            >
              {categories.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={active === c.id}
                  onClick={(e) => {
                    setActive(c.id);
                    // Phone par chuni hui category screen ke beech me aa jaye
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className={`flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-medium transition ${
                    active === c.id
                      ? "border-blue-700 bg-blue-700 text-white shadow"
                      : "bg-white text-slate-700 hover:border-blue-400"
                  }`}
                >
                  <img
                    src={c.thumb}
                    alt=""
                    loading="lazy"
                    width="36"
                    height="36"
                    className="h-7 w-7 shrink-0 rounded-full object-cover"
                  />
                  {c.name}
                </button>
              ))}
            </div>
            {/* Right edge fade: batata hai ki aur categories scroll karne par milengi (sirf phone) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent md:hidden"
            />
          </div>

          {/* key => category badalne par smooth fade-in dobara chalta hai */}
          <div
            key={category.id}
            className="fade-up overflow-hidden rounded-3xl border bg-white shadow-sm"
          >
            {/* Poori image dikhti hai (crop nahi hoti) */}
            <div className="group relative overflow-hidden bg-slate-900">
              <ProductImage
                src={category.image}
                alt={`${category.name} range supplied by S.R.T. Company`}
                className="aspect-video w-full transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-5 pt-16 text-white md:p-7">
                <h2 className="text-2xl font-extrabold md:text-4xl">
                  {category.name}
                </h2>
              </div>
            </div>

            <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-6">
              <div className="min-w-0">
                <p className="text-slate-600">{category.tagline}</p>
                {category.brands && (
                  <p className="mt-2 text-sm text-slate-500">
                    <span className="font-semibold">Makes:</span>{" "}
                    {category.brands.join(", ")}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <a
                  href={mailLink({
                    subject: `Quote Request: ${category.name}`,
                    product: category.name,
                  })}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-800"
                >
                  <Mail size={16} /> Request Quote
                </a>
                <a
                  href={waLink(
                    `Hello S.R.T. Company, I am interested in ${category.name}. Please share a quotation.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
