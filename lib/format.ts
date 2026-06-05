const meses = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

const diasSemana = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
];

export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return `${String(dia).padStart(2, "0")} de ${meses[mes - 1]} de ${ano}`;
}

export function formatarDataCurta(iso: string): { dia: string; mes: string } {
  const [, mes, dia] = iso.split("-").map(Number);
  return {
    dia: String(dia).padStart(2, "0"),
    mes: meses[mes - 1].slice(0, 3).toUpperCase(),
  };
}

export function diaDaSemana(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const d = new Date(ano, mes - 1, dia);
  return diasSemana[d.getDay()];
}
