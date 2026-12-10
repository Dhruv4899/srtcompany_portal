import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ImageOff } from "lucide-react";
import { productPath } from "../data/catalog";
import { iconFor } from "./categoryIcons";

// Ab ye mainly CATEGORY image dikhane ke liye use hota hai (banner, detail page).
export function ProductImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);

  // Reset on src change. Also catch images that already failed before React
  // attached onError (prerendered HTML is hydrated, so the error event can be missed).
  useEffect(() => {
    const el = imgRef.current;
    setFailed(!!el && el.complete && el.naturalWidth === 0);
  }, [src]);

  if (failed)
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-blue-50 to-slate-100 text-blue-300 ${className}`}
      >
        <ImageOff size={26} />
        <span className="text-[11px] font-medium text-slate-400">
          Image coming soon
        </span>
      </div>
    );
  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}

// Product tile (bina alag photo ke): category icon + naam. Click par /products/<category>/<slug>
export default function ProductCard({ item, categoryId }) {
  const Icon = iconFor(categoryId);
  return (
    <Link
      to={productPath(categoryId, item)}
      className="group flex items-center gap-3 rounded-xl border bg-white p-3.5 text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-md"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition duration-300 group-hover:rotate-6 group-hover:bg-blue-700 group-hover:text-white">
        <Icon size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
          {item.name}
        </h3>
        <span className="mt-0.5 block text-[11px] font-semibold text-accent-600">
          Get a quote
        </span>
      </span>
      <ArrowRight
        size={16}
        className="shrink-0 text-slate-300 transition duration-300 group-hover:translate-x-1 group-hover:text-accent-600"
      />
    </Link>
  );
}
