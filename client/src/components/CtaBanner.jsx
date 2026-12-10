import { MessageCircle, Send } from "lucide-react";
import { waLink } from "../utils/whatsapp";
import { mailLink } from "../utils/mail";
import Reveal from "./Reveal";

export default function CtaBanner() {
  return (
    <section className="px-4 py-16">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 px-6 py-14 text-center text-white shadow-xl md:px-12">
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold md:text-4xl">
              Have a solar or wind project BOQ? Let&apos;s source it.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-200">
              Share your item list or drawing and our team will come back with
              a quotation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={mailLink()}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-600 px-8 py-4 font-bold text-white shadow-xl shadow-accent-600/30 transition hover:-translate-y-0.5 hover:bg-accent-500"
              >
                <Send size={18} /> Request a Quote
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
