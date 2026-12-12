import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  ClipboardCheck,
  Layers,
  Send,
  Truck,
  Wind,
  UserCheck,
} from "lucide-react";
import { categories } from "../data/catalog";
import { seo } from "../data/content";
import AboutSection from "../components/AboutSection";
import FocusSection from "../components/FocusSection";
import CtaBanner from "../components/CtaBanner";
import SupplySection from "../components/SupplySection";
import TeamSection from "../components/TeamSection";
import ContactSection from "../components/ContactSection";
import ClientsMarquee from "../components/ClientsMarquee";
import HowItWorks from "../components/HowItWorks";
import { mailLink } from "../utils/mail";
import Seo from "../components/Seo";

// Hero background images: public/images/hero/ me aur images daal kar yahan add karein
// Har slide ke 3 versions: chhota (mobile), medium (tablet/laptop) aur bada (badi screen). Browser khud sahi wala chunta hai.
const heroSlides = [
  {
    src: "/images/hero/wind-solar-1600.webp",
    srcSet:
      "/images/hero/wind-solar-800.webp 800w, /images/hero/wind-solar-1600.webp 1600w, /images/hero/wind-solar-2400.webp 2400w",
  },
];

// "Why S.R.T. Company?" points shown in the hero (copy is positioning, not statistics)
const whyPoints = [
  {
    icon: Layers,
    title: "One Partner, Every Material",
    text: "Cables, switchgear, tools, safety and earthing from a single source. One quote, one point of contact.",
  },
  {
    icon: ClipboardCheck,
    title: "Exactly As Per Your BOQ",
    text: "Makes, ratings and specifications matched to your BOQ. No silent substitutions.",
  },
  {
    icon: Truck,
    title: "Delivered to Your Site",
    text: "PAN-India dispatch straight to your solar or wind project location.",
  },
  {
    icon: UserCheck,
    title: "A Real Person on Your Quote",
    text: "Talk directly to our sourcing desk for quotes, queries and follow-ups.",
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (heroSlides.length < 2) return;
    const t = setInterval(
      () => setSlide((i) => (i + 1) % heroSlides.length),
      6000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Seo title={seo.home.title} description={seo.home.description} path="/" />

      {/* ===== HERO: full screen ===== */}
      <section className="relative flex min-h-svh items-center overflow-hidden bg-slate-950 text-white">
        {/* Background slides (zyada images ho to crossfade hota hai) */}
        {heroSlides.map((h, i) => (
          <div
            key={h.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={h.src}
              srcSet={h.srcSet}
              sizes="100vw"
              width="1600"
              height="1066"
              alt=""
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        ))}

        {/* Overlays: sirf left side dark (text readable), right side ki photo vivid rehti hai */}
        <div className="absolute inset-0 bg-slate-950/55 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-950/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/70 to-transparent" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pb-28 pt-28 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left: text */}
          <div>
            <h1 className="fade-up max-w-4xl font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl xl:text-[3.6rem]">
              <span className="block text-2xl font-medium tracking-wide text-slate-200 sm:text-3xl">
                Your Trusted Partner for
              </span>
              <span className="mt-1 block bg-gradient-to-r from-accent-200 via-accent-300 to-accent-500 bg-clip-text text-transparent">
                Electrical Equipment
              </span>
              <span className="mt-1 block text-white">
                for <span className="text-accent-300">Solar</span> &amp;{" "}
                <span className="text-accent-300">Wind</span> Sites
              </span>
            </h1>
            <div className="fade-up delay-1 mt-5 flex items-center gap-2">
              <span className="h-1 w-16 rounded-full bg-accent-500" />
              <span className="h-1 w-6 rounded-full bg-accent-400/70" />
              <span className="h-1 w-2 rounded-full bg-accent-300/50" />
            </div>

            <p className="fade-up delay-2 mt-6 max-w-xl text-lg leading-relaxed text-slate-200 md:text-xl">
              Send one BOQ. We source switchgear, cables, tools, safety and
              earthing materials and dispatch to sites across India.
            </p>

            <div className="fade-up delay-3 mt-8 flex flex-wrap gap-4">
              <a href={mailLink()}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-accent-600/30 transition hover:-translate-y-0.5 hover:bg-accent-500"
              >
                <Send size={18} /> Request a Quote
              </a>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                View Products <ArrowRight size={18} />
              </Link>
            </div>
          </div>

            {/* Right: Why S.R.T. Company? */}
            <div className="fade-up delay-3 w-full max-w-md rounded-3xl border border-white/20 bg-slate-950/55 p-7 shadow-2xl backdrop-blur-md lg:ml-auto">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-white">
                <Wind size={16} className="text-accent-300" />
                Why S.R.T. Company?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                What you get when you source through us.
              </p>
              <div className="mt-4 h-0.5 w-12 rounded-full bg-accent-500" />

              <ul className="mt-5 divide-y divide-white/10">
                {whyPoints.map((p, i) => (
                  <li
                    key={p.title}
                    className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-accent-700 text-white shadow-lg shadow-accent-600/30 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <p.icon size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold leading-tight text-white">
                        {p.title}
                      </p>
                      <p className="mt-1 text-sm leading-snug text-slate-300">
                        {p.text}
                      </p>
                    </div>
                    <span className="font-display text-xs font-bold tracking-wider text-white/25 transition group-hover:text-accent-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
        </div>

        {/* Product categories strip */}
        <div className="absolute inset-x-0 bottom-0 hidden border-t border-white/10 bg-slate-950/40 backdrop-blur-md md:block">
          <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-4 py-3 text-sm">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-400">
              We supply
            </span>
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/products?category=${c.id}`}
                className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-slate-200 transition hover:border-accent-400 hover:text-accent-300"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 text-white/70 transition hover:text-white md:block"
          aria-label="Scroll down"
        >
          <ChevronDown size={30} className="animate-bounce" />
        </a>
      </section>

      <AboutSection />
      <FocusSection />
      <SupplySection />
      <HowItWorks />
      <TeamSection />

      <ClientsMarquee />

      <CtaBanner />

      <ContactSection />
    </>
  );
}
