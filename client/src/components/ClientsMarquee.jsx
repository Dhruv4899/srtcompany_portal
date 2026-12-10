import { useEffect, useRef, useState } from "react";
import { clientLogos } from "../data/content";
import Reveal from "./Reveal";

// One client tile. Shows the logo when a verified file is configured; otherwise (or if the
// image fails to load) shows a clean text badge, so there is never a broken <img> icon.
function ClientCard({ client, decorative = false }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);
  const showLogo = client.logo && !failed;

  // Catch images that failed before hydration attached onError
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    // mr-6 (gap nahi): -50% par loop seamless rehta hai
    <div
      title={client.name}
      aria-hidden={decorative || undefined}
      className="group mr-6 flex h-28 w-56 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
    >
      {showLogo ? (
        <img
          ref={imgRef}
          src={client.logo}
          alt={decorative ? "" : client.name}
          loading="lazy"
          draggable="false"
          onError={() => setFailed(true)}
          className="max-h-14 w-auto max-w-full object-contain transition duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="line-clamp-3 text-center font-display text-base font-bold leading-snug text-blue-800 transition duration-300 group-hover:scale-105">
          {client.name}
        </span>
      )}
    </div>
  );
}

export default function ClientsMarquee() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <p className="text-base font-semibold uppercase tracking-wider text-accent-600 md:text-lg">
            Clients
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Trusted by Leading Solar, Wind &amp; Renewable Names
          </h2>
        </Reveal>

        <div className="marquee-mask mt-10 overflow-hidden">
          <div className="marquee flex w-max">
            {/* Second copy makes the loop seamless; hidden from screen readers */}
            {[false, true].map((decorative) =>
              clientLogos.map((c) => (
                <ClientCard
                  key={`${decorative ? "b" : "a"}-${c.name}`}
                  client={c}
                  decorative={decorative}
                />
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
