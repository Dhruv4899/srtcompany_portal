import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories } from "../data/catalog";
import { iconFor } from "./categoryIcons";
import Reveal from "./Reveal";

export default function SupplySection() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
                Products
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">
                What We Supply
              </h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 font-semibold text-blue-700"
            >
              View all products{" "}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const Icon = iconFor(c.id);
            return (
              <Reveal key={c.id} delay={(i % 3) * 100} className="h-full">
                <Link
                  to={`/products?category=${c.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
                >
                  {/* Category image (ek photo me poori category) */}
                  <div className="relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={c.thumb}
                      alt={`${c.name} supplied by S.R.T. Company`}
                      loading="lazy"
                      width="640"
                      height="360"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col px-6 pb-6">
                    <div className="relative z-10 -mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg ring-4 ring-white transition duration-300 group-hover:rotate-6 group-hover:bg-accent-600">
                      <Icon size={24} />
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                      {c.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{c.tagline}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-700">
                      Explore{" "}
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
