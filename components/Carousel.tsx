"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Foto } from "@/data/departamentos";

export default function Carousel({
  fotos,
  accent = "purple",
}: {
  fotos: Foto[];
  accent?: "purple" | "blue";
}) {
  const [index, setIndex] = useState(0);
  const total = fotos.length;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (i + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    setIndex(0);
  }, [fotos]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  if (total === 0) return null;

  const dotActive =
    accent === "purple" ? "bg-brand-purple-700" : "bg-brand-blue-700";

  return (
    <div className="relative">
      <div
        className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-black"
        aria-roledescription="carousel"
        aria-label="Fotos do departamento"
      >
        {fotos.map((foto, i) => (
          <div
            key={foto.src}
            className={`absolute inset-0 transition-opacity duration-500 ${
              i === index ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
              priority={i === 0}
            />
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3 text-white">
          <p className="text-sm font-medium drop-shadow max-w-[70%]">
            {fotos[index].alt}
          </p>
          <span className="text-xs font-mono opacity-80">
            {index + 1} / {total}
          </span>
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-black shadow hover:bg-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-black shadow hover:bg-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {fotos.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ir para foto ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? `w-6 ${dotActive}` : "w-2 bg-black/20 hover:bg-black/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
