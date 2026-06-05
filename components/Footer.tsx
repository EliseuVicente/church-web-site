import Link from "next/link";
import SocialIcons from "./SocialIcons";
import { contato } from "@/data/contato";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-black text-white">
      <div className="container-app py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-gradient font-display text-lg font-bold">
              N
            </span>
            <span className="font-display text-lg font-semibold">
              Igreja do Nazareno
            </span>
          </div>
          <p className="mt-4 text-sm text-white/70 leading-relaxed">
            Um lugar de comunhão, fé e missão. Venha nos conhecer — você será
            muito bem-vindo(a).
          </p>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-purple-300">
              Siga-nos
            </h4>
            <div className="mt-3">
              <SocialIcons />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-purple-300">
            Navegação
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/sobre" className="text-white/80 hover:text-white">
                Sobre a igreja
              </Link>
            </li>
            <li>
              <Link href="/pastores" className="text-white/80 hover:text-white">
                Pastores
              </Link>
            </li>
            <li>
              <Link
                href="/departamentos"
                className="text-white/80 hover:text-white"
              >
                Departamentos
              </Link>
            </li>
            <li>
              <Link href="/agenda" className="text-white/80 hover:text-white">
                Agenda
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-purple-300">
            Contato
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              {contato.endereco.rua} — {contato.endereco.cidade}
            </li>
            <li>
              <a
                href={`mailto:${contato.email}`}
                className="hover:text-white"
              >
                {contato.email}
              </a>
            </li>
            <li>{contato.telefone}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-6 text-xs text-white/50 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <span>© {year} Igreja do Nazareno. Todos os direitos reservados.</span>
          <span>Feito com carinho ✦</span>
        </div>
      </div>
    </footer>
  );
}
