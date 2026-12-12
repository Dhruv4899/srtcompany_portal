import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  MapPin,
  ShieldCheck,
  Truck,
  UserCheck,
} from "lucide-react";
import { categories } from "../data/catalog";
import { company, clients, team } from "../data/content";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

const sourcing = team.find((m) => /sourcing/i.test(m.role));

// Trust points: sab baatein company ke apne documented data / site copy se hain
const trust = [
  {
    icon: ShieldCheck,
    title: "GST registered, verifiable",
    text: "Our registration and certificate are published on the Credentials page. Check us before you send a requirement.",
  },
  {
    icon: ClipboardCheck,
    title: "Exactly as per your BOQ",
    text: "Makes, ratings and specifications matched to your list. No silent substitutions.",
  },
  {
    icon: UserCheck,
    title: "A real person on your quote",
    text: `Talk directly to ${sourcing?.name || "our sourcing desk"} and the sourcing team for quotes, queries and follow-ups.`,
  },
  {
    icon: Truck,
    title: "PAN-India dispatch",
    text: "Confirmed material goes straight to your solar or wind project site.",
  },
];

// Numbers: categories / clients apne data se, states ka number content.js (company.statesServed) se
const stats = [
  { label: "Product categories", value: categories.length },
  { label: "States supplied across India", value: company.statesServed },
  { label: "Clients served", value: clients.length },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-20">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-stretch gap-10 px-4 lg:grid-cols-2 lg:gap-14">
        {/* Image + trust badges: poori height me, sab badges photo ke andar */}
        <Reveal className="h-full">
          <div className="relative mx-auto h-[26rem] w-full max-w-md overflow-hidden rounded-3xl shadow-xl sm:h-[32rem] lg:h-full lg:min-h-[34rem] lg:max-w-none">
            <img
              src="/images/hero/wind-solar-800.webp"
              srcSet="/images/hero/wind-solar-800.webp 800w, /images/hero/wind-solar-1600.webp 1600w"
              sizes="(min-width: 1024px) 50vw, 100vw"
              width="1600"
              height="1066"
              loading="lazy"
              decoding="async"
              alt="Renewable energy project site"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/5 to-slate-950/20" />

            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-xl bg-white/95 px-4 py-2.5 text-sm font-semibold text-blue-900 shadow-lg">
              <MapPin size={16} className="text-accent-600" /> New Delhi, India
            </div>

            <Link
              to="/credentials"
              className="group absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur transition hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-600 text-white">
                <BadgeCheck size={24} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-slate-900">
                  GST Registered Company
                </span>
                <span className="block text-sm text-slate-600">
                  Check our registration and certificate before you enquire.
                </span>
              </span>
              <ArrowRight
                size={18}
                className="shrink-0 text-blue-700 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        {/* Text + trust points */}
        <Reveal delay={150}>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
            About Us
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">
            A sourcing partner you can verify, call and hold to your BOQ
          </h2>
          <p className="mt-4 text-slate-600">{company.description}</p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {trust.map((t) => (
              <div
                key={t.title}
                className="group rounded-2xl border bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition duration-300 group-hover:rotate-6 group-hover:bg-blue-700 group-hover:text-white">
                  <t.icon size={20} />
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {t.title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-slate-600">
                  {t.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/credentials"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-800"
            >
              <BadgeCheck size={16} /> View Credentials
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-700"
            >
              Talk to our team <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Stats band */}
      <div className="relative mx-auto mt-20 max-w-7xl px-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 shadow-xl">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent-500/25 blur-3xl" />
            <div className="relative grid divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {stats.map((s) => (
                <div key={s.label} className="px-6 py-8 text-center">
                  <p className="font-display text-4xl font-extrabold text-white">
                    <CountUp to={s.value} suffix="+" />
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
