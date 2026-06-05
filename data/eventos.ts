export type Evento = {
  id: string;
  titulo: string;
  data: string;
  horario: string;
  local: string;
  categoria: "Culto" | "JNI" | "Teens" | "Kids" | "DNI" | "MNI" | "Especial";
  descricao: string;
};

export const eventos: Evento[] = [
  {
    id: "culto-celebracao",
    titulo: "Culto de Celebração",
    data: "2026-06-07",
    horario: "19h00",
    local: "Templo principal",
    categoria: "Culto",
    descricao:
      "Nosso culto semanal de adoração e palavra. Traga sua família e amigos!",
  },
  {
    id: "ebd",
    titulo: "Escola Bíblica Dominical",
    data: "2026-06-07",
    horario: "09h00",
    local: "Salas de aula",
    categoria: "DNI",
    descricao:
      "Classes para todas as idades. Um tempo precioso de estudo da Palavra.",
  },
  {
    id: "jni-encontro",
    titulo: "Encontro JNI — Noite da Juventude",
    data: "2026-06-14",
    horario: "19h30",
    local: "Salão social",
    categoria: "JNI",
    descricao:
      "Louvor, mensagem e comunhão para os jovens. Convide um amigo!",
  },
  {
    id: "kids-festa",
    titulo: "Festa Kids — Dia das Crianças",
    data: "2026-06-21",
    horario: "10h00",
    local: "Pátio da igreja",
    categoria: "Kids",
    descricao:
      "Uma manhã especial para celebrar nossas crianças, com brincadeiras e mensagem.",
  },
  {
    id: "mni-missoes",
    titulo: "Domingo Missionário",
    data: "2026-06-28",
    horario: "19h00",
    local: "Templo principal",
    categoria: "MNI",
    descricao:
      "Culto especial com presença de um(a) missionário(a). Oração e oferta missionária.",
  },
  {
    id: "teens-game-night",
    titulo: "Game Night Teens",
    data: "2026-07-05",
    horario: "18h00",
    local: "Salão social",
    categoria: "Teens",
    descricao:
      "Uma noite divertida com jogos, comida e devocional para nossos adolescentes.",
  },
];

export function getProximosEventos(limit?: number): Evento[] {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const ordenados = [...eventos]
    .filter((e) => new Date(e.data) >= hoje)
    .sort((a, b) => a.data.localeCompare(b.data));

  return typeof limit === "number" ? ordenados.slice(0, limit) : ordenados;
}
