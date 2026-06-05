import type { Metadata } from "next";
import { contato } from "@/data/contato";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a história, missão e valores da nossa igreja.",
};

const marcos = [
  {
    ano: "19XX",
    titulo: "Fundação",
    texto:
      "Um pequeno grupo de famílias começou a se reunir para orar e estudar a Palavra, dando origem à nossa congregação.",
  },
  {
    ano: "19XX",
    titulo: "Primeiro templo",
    texto:
      "Após anos de fidelidade, a igreja construiu o seu primeiro templo, ponto de partida para muitas vidas alcançadas.",
  },
  {
    ano: "20XX",
    titulo: "Crescimento e missões",
    texto:
      "A igreja se firmou nos princípios nazarenos, abraçou a missão global e plantou novas obras na região.",
  },
  {
    ano: "Hoje",
    titulo: "Uma família que cresce",
    texto:
      "Seguimos firmes no propósito de fazer discípulos semelhantes a Cristo, com cultos, departamentos ativos e ações missionárias.",
  },
];

const valores = [
  {
    t: "Cristocêntricos",
    d: "Jesus é o centro de tudo o que somos e fazemos.",
  },
  {
    t: "Bíblicos",
    d: "A Palavra de Deus é nossa regra de fé e prática.",
  },
  {
    t: "Santidade",
    d: "Cremos em uma vida transformada pelo poder do Espírito Santo.",
  },
  {
    t: "Missionários",
    d: "Vivemos o chamado de levar o evangelho a todos os povos.",
  },
];

export default function SobrePage() {
  return (
    <>
      <section className="bg-brand-gradient text-white">
        <div className="container-app py-20">
          <p className="section-eyebrow text-brand-purple-200">Nossa história</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Uma igreja que crê, ama e envia.
          </h1>
          <p className="mt-5 max-w-2xl text-white/85 leading-relaxed">
            Nossa caminhada é marcada pela fidelidade de Deus. De um pequeno
            grupo a uma comunidade vibrante, seguimos com o mesmo propósito:
            anunciar Jesus e formar discípulos.
          </p>
        </div>
      </section>

      <section className="container-app py-20">
        <p className="section-eyebrow">Linha do tempo</p>
        <h2 className="section-title mt-2">Marcos da nossa caminhada</h2>

        <ol className="mt-10 relative border-l-2 border-brand-purple-200 pl-8 space-y-10">
          {marcos.map((m) => (
            <li key={m.ano} className="relative">
              <span className="absolute -left-[42px] grid h-7 w-7 place-items-center rounded-full bg-brand-purple-700 text-white text-xs font-bold ring-4 ring-white">
                ✦
              </span>
              <p className="text-sm font-semibold text-brand-purple-700">
                {m.ano}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold">
                {m.titulo}
              </h3>
              <p className="mt-2 text-black/70 leading-relaxed max-w-2xl">
                {m.texto}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-brand-gradient-soft">
        <div className="container-app py-20 grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-eyebrow">Nossa missão</p>
            <h2 className="section-title mt-2">
              Fazer discípulos semelhantes a Cristo nas nações.
            </h2>
            <p className="mt-5 text-black/70 leading-relaxed">
              Como Igreja do Nazareno, abraçamos a missão global da nossa
              denominação. Aqui, isso se traduz em cultos significativos,
              ensino fiel da Palavra, cuidado pastoral próximo e envio
              missionário.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {valores.map((v) => (
              <div
                key={v.t}
                className="rounded-2xl bg-white p-6 border border-black/5"
              >
                <h3 className="font-display text-lg font-semibold">{v.t}</h3>
                <p className="mt-2 text-sm text-black/70 leading-relaxed">
                  {v.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-app py-20">
        <div className="rounded-3xl border border-black/5 bg-white p-10 grid gap-8 md:grid-cols-3">
          <div>
            <p className="section-eyebrow">Onde estamos</p>
            <h3 className="mt-2 font-display text-xl font-semibold">
              Endereço
            </h3>
            <p className="mt-2 text-black/70">
              {contato.endereco.rua}
              <br />
              {contato.endereco.bairro} · {contato.endereco.cidade}
            </p>
          </div>
          <div>
            <p className="section-eyebrow">Cultos</p>
            <h3 className="mt-2 font-display text-xl font-semibold">Horários</h3>
            <ul className="mt-2 text-black/70 space-y-1">
              <li>Domingo · 09h00 (EBD)</li>
              <li>Domingo · 19h00 (Culto)</li>
              <li>Quarta · 19h30 (Oração)</li>
            </ul>
          </div>
          <div>
            <p className="section-eyebrow">Contato</p>
            <h3 className="mt-2 font-display text-xl font-semibold">Fale conosco</h3>
            <p className="mt-2 text-black/70">
              <a href={`mailto:${contato.email}`} className="hover:text-brand-purple-700">
                {contato.email}
              </a>
              <br />
              {contato.telefone}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
