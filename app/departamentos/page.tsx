import type { Metadata } from "next";
import { departamentos } from "@/data/departamentos";
import DepartamentosTabs from "@/components/DepartamentosTabs";

export const metadata: Metadata = {
  title: "Departamentos",
  description:
    "Conheça os departamentos da nossa igreja: JNI, Teens, Kids, DNI e MNI.",
};

export default function DepartamentosPage() {
  return (
    <>
      <section className="bg-brand-gradient text-white">
        <div className="container-app py-20">
          <p className="section-eyebrow text-brand-purple-200">Departamentos</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Há um lugar para cada idade e chamado
          </h1>
          <p className="mt-5 max-w-2xl text-white/85 leading-relaxed">
            Cada departamento existe para servir, formar e mobilizar o corpo de
            Cristo. Navegue pelas abas e descubra onde você pode se conectar.
          </p>
        </div>
      </section>

      <section className="container-app py-16">
        <DepartamentosTabs departamentos={departamentos} />
      </section>
    </>
  );
}
