import type { Metadata } from "next";
import Image from "next/image";
import { pastores } from "@/data/pastores";

export const metadata: Metadata = {
  title: "Pastores",
  description: "Conheça os pastores que cuidam da nossa igreja.",
};

export default function PastoresPage() {
  return (
    <>
      <section className="bg-brand-gradient text-white">
        <div className="container-app py-20">
          <p className="section-eyebrow text-brand-purple-200">Liderança</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Nossos pastores
          </h1>
          <p className="mt-5 max-w-2xl text-white/85 leading-relaxed">
            Servos dedicados ao cuidado e ensino do rebanho, ministrando com
            amor e fidelidade à Palavra.
          </p>
        </div>
      </section>

      <section className="container-app py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pastores.map((p) => (
            <article
              key={p.id}
              className="group rounded-3xl border border-black/5 bg-white overflow-hidden shadow-sm transition hover:shadow-lg hover:-translate-y-0.5"
            >
              <div className="relative aspect-[4/5] bg-brand-gradient-soft">
                <Image
                  src={p.foto}
                  alt={`Foto de ${p.nome}`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" />
                <span className="absolute left-4 bottom-4 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-purple-800 shadow-sm">
                  {p.cargo}
                </span>
              </div>

              <div className="p-6">
                <h2 className="font-display text-2xl font-semibold">{p.nome}</h2>
                <p className="mt-3 text-sm text-black/70 leading-relaxed">
                  {p.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
