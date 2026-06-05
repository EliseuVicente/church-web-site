import type { Metadata } from "next";
import { getProximosEventos } from "@/data/eventos";
import { formatarData, formatarDataCurta, diaDaSemana } from "@/lib/format";

export const metadata: Metadata = {
  title: "Agenda",
  description: "Confira os próximos eventos e cultos da nossa igreja.",
};

const categoriaCor: Record<string, string> = {
  Culto: "bg-brand-purple-50 text-brand-purple-800",
  JNI: "bg-brand-purple-100 text-brand-purple-800",
  Teens: "bg-brand-blue-100 text-brand-blue-800",
  Kids: "bg-yellow-50 text-yellow-800",
  DNI: "bg-brand-blue-50 text-brand-blue-800",
  MNI: "bg-emerald-50 text-emerald-800",
  Especial: "bg-pink-50 text-pink-800",
};

export default function AgendaPage() {
  const eventos = getProximosEventos();

  return (
    <>
      <section className="bg-brand-gradient text-white">
        <div className="container-app py-20">
          <p className="section-eyebrow text-brand-purple-200">Agenda</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Próximos eventos
          </h1>
          <p className="mt-5 max-w-2xl text-white/85 leading-relaxed">
            Cultos, encontros e ações especiais. Marque na sua agenda — será uma
            alegria ter você conosco.
          </p>
        </div>
      </section>

      <section className="container-app py-20">
        {eventos.length === 0 ? (
          <p className="text-center text-black/60">
            Em breve novos eventos por aqui.
          </p>
        ) : (
          <ul className="space-y-4">
            {eventos.map((e) => {
              const { dia, mes } = formatarDataCurta(e.data);
              return (
                <li
                  key={e.id}
                  className="rounded-2xl border border-black/5 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-6"
                >
                  <div className="flex sm:flex-col items-center sm:items-center justify-center sm:justify-center rounded-xl bg-brand-gradient-soft text-brand-purple-900 px-5 py-4 sm:min-w-[96px]">
                    <span className="font-display text-3xl font-bold leading-none">
                      {dia}
                    </span>
                    <span className="ml-2 sm:ml-0 sm:mt-1 text-xs font-semibold tracking-widest">
                      {mes}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                          categoriaCor[e.categoria] ?? "bg-black/5 text-black/70"
                        }`}
                      >
                        {e.categoria}
                      </span>
                      <span className="text-xs text-black/50">
                        {diaDaSemana(e.data)} · {formatarData(e.data)}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold">
                      {e.titulo}
                    </h3>
                    <p className="mt-1 text-sm text-black/70">{e.descricao}</p>
                    <p className="mt-3 text-sm text-black/60">
                      🕒 {e.horario} · 📍 {e.local}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
