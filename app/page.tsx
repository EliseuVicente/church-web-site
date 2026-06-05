import Link from "next/link";
import { departamentos } from "@/data/departamentos";
import { getProximosEventos } from "@/data/eventos";
import { formatarData, diaDaSemana } from "@/lib/format";

export default function HomePage() {
  const proximos = getProximosEventos(3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-gradient text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_40%)]" />
        <div className="container-app relative py-24 sm:py-32">
          <p className="section-eyebrow text-brand-purple-200">
            Seja muito bem-vindo(a)
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl sm:text-6xl font-display font-bold leading-tight">
            Um lugar de fé, comunhão e propósito.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85 leading-relaxed">
            Somos uma família que crê em Jesus, ama as pessoas e vive a missão.
            Venha celebrar conosco aos domingos e descobrir uma comunidade que
            caminha junto com você.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/agenda" className="btn-primary bg-white text-brand-purple-800 hover:bg-brand-purple-50">
              Ver agenda
            </Link>
            <Link
              href="/sobre"
              className="btn-secondary bg-transparent border-white/30 text-white hover:bg-white/10"
            >
              Nossa história
            </Link>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="container-app py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              t: "Adoração",
              d: "Cultos vibrantes, com louvor e a Palavra que transforma vidas.",
            },
            {
              t: "Comunhão",
              d: "Grupos, departamentos e relacionamentos que sustentam a fé.",
            },
            {
              t: "Missão",
              d: "Servimos a nossa cidade e participamos da missão global da igreja.",
            },
          ].map((p) => (
            <div
              key={p.t}
              className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm transition hover:shadow-md hover:border-brand-purple-200"
            >
              <h3 className="text-2xl font-display font-semibold">{p.t}</h3>
              <p className="mt-3 text-black/70 leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Departamentos preview */}
      <section className="bg-brand-gradient-soft">
        <div className="container-app py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="section-eyebrow">Departamentos</p>
              <h2 className="section-title mt-2">Há um lugar para você</h2>
            </div>
            <Link href="/departamentos" className="btn-secondary">
              Ver todos
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {departamentos.map((d) => (
              <Link
                key={d.slug}
                href={`/departamentos#${d.slug}`}
                className="group rounded-2xl bg-white p-6 border border-black/5 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-white text-sm font-bold ${
                    d.cor === "purple"
                      ? "bg-brand-purple-700"
                      : "bg-brand-blue-700"
                  }`}
                >
                  {d.sigla.charAt(0)}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  {d.sigla}
                </h3>
                <p className="mt-1 text-sm text-black/60">{d.publico}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Próximos eventos */}
      <section className="container-app py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="section-eyebrow">Agenda</p>
            <h2 className="section-title mt-2">Próximos eventos</h2>
          </div>
          <Link href="/agenda" className="btn-secondary">
            Ver agenda completa
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {proximos.map((e) => (
            <article
              key={e.id}
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex items-center rounded-full bg-brand-purple-50 px-3 py-1 text-xs font-semibold text-brand-purple-800">
                {e.categoria}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">
                {e.titulo}
              </h3>
              <p className="mt-2 text-sm text-black/70">
                {diaDaSemana(e.data)} · {formatarData(e.data)} · {e.horario}
              </p>
              <p className="mt-1 text-sm text-black/60">{e.local}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-app pb-20">
        <div className="rounded-3xl bg-black text-white p-10 sm:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold">
              Visite-nos no próximo culto
            </h2>
            <p className="mt-3 text-white/70 max-w-xl">
              Você é nosso(a) convidado(a). Será uma alegria recebê-lo(a) na
              nossa casa.
            </p>
          </div>
          <Link
            href="/sobre"
            className="btn-primary bg-brand-purple-500 hover:bg-brand-purple-400"
          >
            Saiba como chegar
          </Link>
        </div>
      </section>
    </>
  );
}
