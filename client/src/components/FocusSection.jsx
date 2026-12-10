import { Link } from "react-router-dom";
import { ArrowRight, Sun, Wind } from "lucide-react";
import { categories } from "../data/catalog";
import Reveal from "./Reveal";

// Do focus areas (Solar, Wind). Chips link to the catalog categories most used on those sites.
const areas = [
  {
    id: "solar",
    icon: Sun,
    title: "Solar",
    text: "Installation tools, cables, lugs, earthing and testing instruments for solar plants and rooftop sites.",
    cats: [
      "tools-tackles",
      "wires-cables",
      "earthing-materials",
      "lugs",
      "measuring-testing",
    ],
  },
  {
    id: "wind",
    icon: Wind,
    title: "Wind",
    text: "Lifting tackles, height-safety gear, lighting, switchgear and hardware for wind project sites.",
    cats: ["safety-products", "lighting", "switchgear", "hardware"],
  },
];

export default function FocusSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
            Our Focus
          </p>
          <h2 className="mt-2 max-w-3xl text-3xl font-extrabold text-slate-900 md:text-4xl">
            Built around Solar, Wind &amp; Renewable Energy projects
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {areas.map((a, i) => {
            const chips = a.cats
              .map((id) => categories.find((c) => c.id === id))
              .filter(Boolean);
            return (
              <Reveal key={a.id} delay={i * 120}>
                <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 p-7 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-500/20 blur-2xl" />
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/25">
                      <a.icon size={28} />
                    </div>
                    <h3 className="mt-5 text-2xl font-extrabold">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {a.text}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {chips.map((c) => (
                        <Link
                          key={c.id}
                          to={`/products?category=${c.id}`}
                          className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium transition hover:border-accent-300 hover:bg-white/20"
                        >
                          {c.name} <ArrowRight size={12} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
