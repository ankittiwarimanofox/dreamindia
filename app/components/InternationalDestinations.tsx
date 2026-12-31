"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { internationalDestinations, type InternationalDestination } from "@/app/data/internationalDestinations";
import { formatINR } from "@/app/data/himachalPackages";
import { SITE } from "@/app/lib/site";

const enquiryLink = (d: InternationalDestination) => {
  const details = d.price ? ` (${d.nights}N/${d.days}D, from ${formatINR(d.price)} per person)` : "";
  const text = `Hello! I'm interested in a ${d.name} tour package${details}. Please share the details.`;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
};

/** Swipeable row of international destinations; each card opens a WhatsApp enquiry. */
export default function InternationalDestinations() {
  const rowRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const update = () =>
      setEdge({
        start: row.scrollLeft <= 4,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 4,
      });
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.querySelector("li");
    if (row && card) row.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  const arrow =
    "w-12 h-12 shrink-0 rounded-full border border-gray-300 bg-white text-[#004381] flex items-center justify-center transition-colors hover:bg-[#004381] hover:text-white disabled:opacity-35 disabled:pointer-events-none";

  return (
    <section id="international-destinations" className="bg-[#F3F8FC] py-20 md:py-24 overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[300px_minmax(0,1fr)] gap-10 lg:gap-14 items-center">
        <div>
          <h2 className="text-[#004381] text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            International <span className="text-[#1D70B7]">Destinations</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 mb-8">
            Beaches, city breaks and family holidays abroad, planned by the same team that handles your Himachal trips.
          </p>
          <Link href="/contact-us/" className="inline-flex items-center gap-2 bg-[#004381] hover:bg-[#1D70B7] text-white font-bold px-7 py-3.5 rounded-full transition-colors">
            Plan a trip abroad <ArrowRight size={18} />
          </Link>
        </div>

        <div className="min-w-0">
          <ul ref={rowRef} className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mr-6 pr-6 lg:mr-0 lg:pr-0">
            {internationalDestinations.map((d) => (
              <li key={d.id} className="snap-start shrink-0 w-[240px] sm:w-[260px]">
                <a
                  href={enquiryLink(d)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${d.name} tour packages on WhatsApp`}
                  className="group relative block aspect-[3/4] rounded-3xl overflow-hidden bg-[#004381] focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#FFA524]"
                >
                  <img
                    src={`/images/intl-${d.id}-400.webp`}
                    srcSet={`/images/intl-${d.id}-400.webp 400w, /images/intl-${d.id}-800.webp 800w`}
                    sizes="280px"
                    width={400}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    alt={d.alt}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 via-45% to-transparent to-75%" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="text-2xl font-black leading-tight">{d.name}</h3>
                    <p className="text-sm text-white/90 mt-1">{d.highlights}</p>
                    <div className="flex items-end justify-between gap-3 mt-3">
                      <div>
                        {d.price ? (
                          <>
                            <p className="text-xl font-black leading-none">From {formatINR(d.price)}*</p>
                            <p className="text-xs text-white/90 mt-1.5">{d.nights}N / {d.days}D, per person</p>
                          </>
                        ) : (
                          <p className="text-lg font-black leading-tight">Price on request</p>
                        )}
                      </div>
                      <span className="w-10 h-10 shrink-0 rounded-full bg-white text-[#004381] flex items-center justify-center group-hover:bg-[#FFA524] transition-colors">
                        <ArrowRight size={18} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 mt-6">
            <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous international destinations" className={arrow}><ArrowLeft size={20} /></button>
            <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="More international destinations" className={arrow}><ArrowRight size={20} /></button>
            <p className="text-sm text-gray-600 ml-2">*Starting price. Final cost depends on dates, hotel and flights.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
