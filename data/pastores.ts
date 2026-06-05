export type Pastor = {
  id: string;
  nome: string;
  cargo: string;
  bio: string;
  foto: string;
};

export const pastores: Pastor[] = [
  {
    id: "pastor-titular",
    nome: "Pr. Nome do Pastor",
    cargo: "Pastor Titular",
    bio: "Lidera a igreja desde [ano], com formação no Seminário Nazareno. Casado(a) com [nome], tem [n] filhos. Sua paixão é ver vidas transformadas pelo evangelho.",
    foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=900&auto=format&fit=crop",
  },
  {
    id: "pastora-auxiliar",
    nome: "Pra. Nome da Pastora",
    cargo: "Pastora Auxiliar",
    bio: "Atua no ministério de ensino e aconselhamento. Tem dedicado sua vida ao discipulado de mulheres e ao fortalecimento das famílias.",
    foto: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&auto=format&fit=crop",
  },
  {
    id: "pastor-jovens",
    nome: "Pr. Nome do Pastor de Jovens",
    cargo: "Pastor de Jovens",
    bio: "Responsável pela JNI, acompanha a juventude da igreja com mentoria, eventos e formação ministerial.",
    foto: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=900&auto=format&fit=crop",
  },
];
