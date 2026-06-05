"use client";

import { useEffect, useState } from "react";
import Carousel from "./Carousel";
import type { Departamento } from "@/data/departamentos";

export default function DepartamentosTabs({
  departamentos,
}: {
  departamentos: Departamento[];
}) {
  const [activeSlug, setActiveSlug] = useState(departamentos[0]?.slug ?? "");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && departamentos.some((d) => d.slug === hash)) {
      setActiveSlug(hash);
    }
  }, [departamentos]);

  function selectTab(slug: string) {
    setActiveSlug(slug);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${slug}`);
    }
  }

  const active =
    departamentos.find((d) => d.slug === activeSlug) ?? departamentos[0];

  if (!active) return null;

  const accent = active.cor;
  const accentSolid =
    accent === "purple" ? "bg-brand-purple-700" : "bg-brand-blue-700";
  const accentSoftText =
    accent === "purple" ? "text-brand-purple-700" : "text-brand-blue-700";
  const accentSoftBg =
    accent === "purple" ? "bg-brand-purple-50" : "bg-brand-blue-50";
  const accentRing =
    accent === "purple"
      ? "ring-brand-purple-200"
      : "ring-brand-blue-200";

  return (
    <div>
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Departamentos"
        className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto"
      >
        <div className="inline-flex min-w-full sm:min-w-0 gap-2 rounded-full bg-white border border-black/5 p-1.5 shadow-sm">
          {departamentos.map((d) => {
            const isActive = d.slug === active.slug;
            const tabAccent =
              d.cor === "purple"
                ? "bg-brand-purple-700"
                : "bg-brand-blue-700";
            return (
              <button
                key={d.slug}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${d.slug}`}
                id={`tab-${d.slug}`}
                onClick={() => selectTab(d.slug)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? `${tabAccent} text-white shadow-sm`
                    : "text-black/60 hover:text-black hover:bg-black/5"
                }`}
              >
                {d.sigla}
              </button>
            );
          })}
        </div>
      </div>

      {/* Painel ativo */}
      <div
        key={active.slug}
        role="tabpanel"
        id={`panel-${active.slug}`}
        aria-labelledby={`tab-${active.slug}`}
        className="mt-10 grid gap-10 lg:grid-cols-5"
      >
        {/* Coluna esquerda — carrossel + versículo */}
        <div className="lg:col-span-3 space-y-6">
          <Carousel fotos={active.fotos} accent={accent} />

          <blockquote
            className={`rounded-2xl ${accentSoftBg} ring-1 ${accentRing} p-6`}
          >
            <p className="font-display text-lg italic text-black/85 leading-relaxed">
              “{active.versiculo.texto}”
            </p>
            <footer className={`mt-3 text-sm font-semibold ${accentSoftText}`}>
              — {active.versiculo.referencia}
            </footer>
          </blockquote>
        </div>

        {/* Coluna direita — info + atividades + CTA */}
        <div className="lg:col-span-2 space-y-6">
          <header>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.2em] ${accentSoftText}`}
            >
              {active.publico}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold">
              {active.sigla}
            </h2>
            <p className="mt-1 font-display text-lg text-black/70">
              {active.nome}
            </p>
          </header>

          <p className="text-black/75 leading-relaxed">
            {active.descricaoLonga}
          </p>

          <div className="rounded-2xl border border-black/5 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50">
              Encontros
            </p>
            <p className="mt-1 font-medium">{active.encontros}</p>
          </div>

          {/* Atividades */}
          <div>
            <h3 className="font-display text-xl font-semibold">
              Atividades & programação
            </h3>
            <ul className="mt-4 space-y-3">
              {active.atividades.map((a) => (
                <li
                  key={a.titulo}
                  className="rounded-xl border border-black/5 bg-white p-4 flex gap-4"
                >
                  <span
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${accentSolid}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-semibold leading-tight">{a.titulo}</p>
                    <p className="text-xs text-black/50 mt-0.5">{a.quando}</p>
                    {a.descricao && (
                      <p className="text-sm text-black/70 mt-1">{a.descricao}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA de contato */}
          {(active.contato?.whatsapp || active.contato?.instagram) && (
            <div className="rounded-2xl bg-black text-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Fale com a equipe
              </p>
              <p className="mt-1 font-display text-lg">
                Quer participar ou tirar dúvidas?
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.contato.whatsapp && (
                  <a
                    href={active.contato.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.46 0 .09 5.37.09 11.95c0 2.11.55 4.16 1.6 5.97L0 24l6.27-1.64a11.93 11.93 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.47-8.4Zm-8.48 18.4h-.01a9.93 9.93 0 0 1-5.06-1.39l-.36-.21-3.72.97 1-3.63-.24-.37a9.92 9.92 0 0 1-1.52-5.3c0-5.48 4.46-9.93 9.94-9.93a9.87 9.87 0 0 1 7.02 2.91 9.87 9.87 0 0 1 2.9 7.03c0 5.48-4.46 9.93-9.95 9.93Zm5.45-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                    </svg>
                    WhatsApp
                  </a>
                )}
                {active.contato.instagram && (
                  <a
                    href={active.contato.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                    Instagram
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
